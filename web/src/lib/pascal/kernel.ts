/** Warp flash-decode for sm_61, head_dim 128. One warp, one query, one sequence split. */
export const FLASH_DECODE_CU = `// pascalstrata/flash_decode_dp4a.cu
// Consumer Pascal: fma.rn.f16x2 runs at 1/64 of FP32. Attention stays on __dp4a.
// K is [kv_head, seq, 128] int8, 128-byte aligned. One token is one coalesced load.
// V is the same layout. Each lane owns 4 channels and never talks to its neighbors
// except to reduce the score. Launch:
//   grid  = dim3(splits, kv_heads * group)
//   block = 32
//   splits = min(24, max(1, sms * 4 / kv_heads))   // 10 SM on a 1060

#include <cuda_runtime.h>
#include <cstdint>

template <int DIM>
__global__ void __launch_bounds__(32, 16)
pascal_flash_decode_dp4a(
    const int8_t* __restrict__ q,       // [heads, DIM]
    const float* __restrict__ q_scale,  // [heads]
    const int8_t* __restrict__ k,       // [kv_heads, seq, DIM]
    const float* __restrict__ k_scale, // [kv_heads, seq]  one scale per token
    const int8_t* __restrict__ v,
    const float* __restrict__ v_scale, // [kv_heads, seq]
    float* __restrict__ partial,        // [splits, heads, DIM]
    float* __restrict__ row_m,          // [splits, heads]
    float* __restrict__ row_l,
    int seq, int kv_heads, int group, int splits)
{
    constexpr int ELEMS = DIM / 32;             // 4 when DIM == 128
    const int split = blockIdx.x;
    const int head = blockIdx.y;
    const int kv = head / group;
    const int lane = threadIdx.x;
    const int span = (seq + splits - 1) / splits;
    const int t0 = split * span;
    const int t1 = min(seq, t0 + span);
    if (t0 >= t1) return;

    int qreg[ELEMS];
    const int8_t* qh = q + head * DIM + lane * ELEMS;
    #pragma unroll
    for (int i = 0; i < ELEMS; i += 4) {
        qreg[i / 4] = *reinterpret_cast<const int*>(qh + i);
    }

    const float scale_q = q_scale[head];
    const int8_t* kbase = k + (static_cast<long long>(kv) * seq) * DIM;
    const int8_t* vbase = v + (static_cast<long long>(kv) * seq) * DIM;
    const float* ks = k_scale + static_cast<long long>(kv) * seq;
    const float* vs = v_scale + static_cast<long long>(kv) * seq;

    float acc[ELEMS];
    #pragma unroll
    for (int i = 0; i < ELEMS; ++i) acc[i] = 0.f;
    float m_i = -1e30f;
    float l_i = 0.f;

    for (int t = t0; t < t1; ++t) {
        const int8_t* kt = kbase + static_cast<long long>(t) * DIM + lane * ELEMS;
        int dot = 0;
        #pragma unroll
        for (int i = 0; i < ELEMS; i += 4) {
            int packed = *reinterpret_cast<const int*>(kt + i);
            dot = __dp4a(qreg[i / 4], packed, dot);
        }
        #pragma unroll
        for (int off = 16; off > 0; off >>= 1)
            dot += __shfl_xor_sync(0xffffffff, dot, off);

        float score = __int2float_rn(dot) * scale_q * ks[t];
        float m2 = fmaxf(m_i, score);
        float alpha = __expf(m_i - m2);
        float p = __expf(score - m2);
        l_i = l_i * alpha + p;
        m_i = m2;

        const int8_t* vt = vbase + static_cast<long long>(t) * DIM + lane * ELEMS;
        #pragma unroll
        for (int i = 0; i < ELEMS; ++i)
            acc[i] = acc[i] * alpha + p * (static_cast<float>(vt[i]) * vs[t]);
    }

    float* o = partial + (static_cast<long long>(split) * kv_heads * group + head) * DIM + lane * ELEMS;
    #pragma unroll
    for (int i = 0; i < ELEMS; ++i) o[i] = acc[i];
    if (lane == 0) {
        const int slot = split * kv_heads * group + head;
        row_m[slot] = m_i;
        row_l[slot] = l_i;
    }
}

// Merge splits. One warp per query head. KV was read once per split, not once per head.
__global__ void pascal_flash_decode_reduce(
    const float* __restrict__ partial,
    const float* __restrict__ row_m,
    const float* __restrict__ row_l,
    float* __restrict__ out,
    int dim, int heads, int splits)
{
    const int head = blockIdx.x;
    const int lane = threadIdx.x;
    float m = -1e30f;
    for (int s = 0; s < splits; ++s)
        m = fmaxf(m, row_m[s * heads + head]);
    float l = 0.f;
    for (int s = 0; s < splits; ++s) {
        float ms = row_m[s * heads + head];
        l += row_l[s * heads + head] * __expf(ms - m);
    }
    float inv = 1.f / l;
    for (int d = lane; d < dim; d += 32) {
        float acc = 0.f;
        for (int s = 0; s < splits; ++s) {
            float w = __expf(row_m[s * heads + head] - m) * inv;
            acc += w * partial[(static_cast<long long>(s) * heads + head) * dim + d];
        }
        out[static_cast<long long>(head) * dim + d] = acc;
    }
}

// sm_61 cubin is built with nvcc -arch=sm_61 from the CUDA 12 toolkit.
// CUDA 13 dropped Pascal; the driver still loads an sm_61 cubin.
template __global__ void pascal_flash_decode_dp4a<128>(
    const int8_t*, const float*, const int8_t*, const float*,
    const int8_t*, const float*, float*, float*, float*,
    int, int, int, int);
`;

export const SCHEDULE_RS = `// pascalstrata/src/schedule.rs
// The step the FP32 fallback does not take on a 6 GB sm_61 card.

pub struct PascalStep {
    pub splits: u32,
    pub pack_kv: bool,
    pub keep_hot_experts: bool,
}

impl PascalStep {
    /// 4 blocks resident per SM. A 1060 has 10 SMs; a GQA layer with 4 KV heads
    /// would otherwise wake only 4 of them.
    pub fn decode(sms: u32, kv_heads: u32, seq: u32) -> Self {
        let splits = if seq >= 1024 {
            (sms.saturating_mul(4) / kv_heads.max(1)).clamp(1, 24)
        } else {
            1
        };
        Self { splits, pack_kv: true, keep_hot_experts: true }
    }
}

/// 48 KB shared memory. int8 K at head_dim 128 can hold Br=64, Bc=128.
/// The 32×16 tile in a generic Pascal path is sized for head_dim 256 FP32.
pub fn prefill_tile(head_dim: u32) -> (u32, u32) {
    if head_dim <= 128 { (64, 128) } else { (32, 32) }
}

/// MTP: the draft is 4 tokens, the verify is one flash-decode with a query
/// batch. K and V move once. Expected accept at p=0.66 is (1-p^4)/(1-p).
pub fn mtp_accept(p: f32, k: u32) -> f32 {
    if (p - 1.0).abs() < 1e-4 { return k as f32; }
    (1.0 - p.powi(k as i32)) / (1.0 - p)
}
`;
