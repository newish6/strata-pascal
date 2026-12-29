import { i as __toESM } from "../_runtime.mjs";
import { Ut as require_jsx_runtime, Wt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-TZhkGfsx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var CARDS = [
	{
		id: "1060",
		name: "GTX 1060 6GB",
		arch: "pascal",
		sms: 10,
		fp32: 4.4,
		mem: 192,
		vram: 6,
		l2: 1536,
		smem: 48,
		pcie: 11,
		note: "GP106 · sm_61 · 10 SM · fp16×2 = 1/64 FP32"
	},
	{
		id: "1050ti",
		name: "GTX 1050 Ti 4GB",
		arch: "pascal",
		sms: 6,
		fp32: 2.1,
		mem: 112,
		vram: 4,
		l2: 1024,
		smem: 48,
		pcie: 11,
		note: "GP107 · sm_61 · узкая шина"
	},
	{
		id: "1070",
		name: "GTX 1070 8GB",
		arch: "pascal",
		sms: 15,
		fp32: 6.5,
		mem: 256,
		vram: 8,
		l2: 2048,
		smem: 48,
		pcie: 12,
		note: "GP104 · sm_61"
	},
	{
		id: "1080",
		name: "GTX 1080 8GB",
		arch: "pascal",
		sms: 20,
		fp32: 8.9,
		mem: 320,
		vram: 8,
		l2: 2048,
		smem: 48,
		pcie: 12,
		note: "GP104 · sm_61"
	},
	{
		id: "1080ti",
		name: "GTX 1080 Ti 11GB",
		arch: "pascal",
		sms: 28,
		fp32: 11.3,
		mem: 484,
		vram: 11,
		l2: 2816,
		smem: 48,
		pcie: 12,
		note: "GP102 · sm_61"
	},
	{
		id: "p40",
		name: "Tesla P40 24GB",
		arch: "pascal",
		sms: 30,
		fp32: 11.8,
		mem: 346,
		vram: 24,
		l2: 3072,
		smem: 48,
		pcie: 12,
		note: "GP102 · карта из публичных замеров RustingStrata"
	},
	{
		id: "970",
		name: "GTX 970 4GB",
		arch: "maxwell",
		sms: 13,
		fp32: 3.9,
		mem: 224,
		vram: 3.5,
		l2: 1792,
		smem: 48,
		pcie: 10,
		note: "GM204 · sm_52 · нет __dp4a"
	},
	{
		id: "1660s",
		name: "GTX 1660 SUPER 6GB",
		arch: "turing",
		sms: 22,
		fp32: 5,
		mem: 336,
		vram: 6,
		l2: 1536,
		smem: 64,
		pcie: 12,
		note: "TU116 · без тензорных ядер · fp16×2 честный"
	}
];
var PROFILES = [
	{
		id: "hybrid",
		name: "MoE 35B-A3B, длинный KV",
		blurb: "Гибрид класса Qwen3.6: 24 слоя полного внимания, эксперты живут в кэше, пока KV их не вытеснит. На 6 ГБ это и есть стена 131k.",
		layers: 48,
		fullLayers: 24,
		attn: "hybrid",
		qHeads: 16,
		kvHeads: 4,
		headDim: 128,
		expertActive: .72,
		hotSet: 2.6,
		denseQ4: .48,
		window: 0,
		topk: 0
	},
	{
		id: "qsa",
		name: "MoE, sparse QSA",
		blurb: "Полные слои читают окно и top-k, а не весь кэш. Decode почти плоский по длине; prefill упирается в экспертов и gather.",
		layers: 48,
		fullLayers: 16,
		attn: "qsa",
		qHeads: 16,
		kvHeads: 2,
		headDim: 256,
		expertActive: .9,
		hotSet: 3.2,
		denseQ4: .55,
		window: 512,
		topk: 64
	},
	{
		id: "dense4",
		name: "Плотный 4B",
		blurb: "Все слои плотные, экспертов нет. На P40 RustingStrata публиковал ~34 tok/s decode на коротком контексте.",
		layers: 36,
		fullLayers: 36,
		attn: "dense",
		qHeads: 32,
		kvHeads: 8,
		headDim: 128,
		expertActive: 0,
		hotSet: 0,
		denseQ4: 2.4,
		window: 0,
		topk: 0
	},
	{
		id: "dense7",
		name: "Плотный 7B Q4",
		blurb: "Классический плотный decode. На 131k шаг — это чтение KV. Если кэш не влез, остаток едет по PCIe.",
		layers: 32,
		fullLayers: 32,
		attn: "dense",
		qHeads: 32,
		kvHeads: 8,
		headDim: 128,
		expertActive: 0,
		hotSet: 0,
		denseQ4: 4.1,
		window: 0,
		topk: 0
	}
];
var KV_BYTES = {
	f16: 2,
	q8: 1.0625,
	q4: .5625,
	t3: 50 / 128
};
var KV_LABEL = {
	f16: "FP16",
	q8: "Q8",
	q4: "Q4",
	t3: "T3 · 50 Б / 128"
};
var GB = 1e9;
var CONTEXT_TICKS = [
	1024,
	2048,
	4096,
	8192,
	16384,
	32768,
	65536,
	98304,
	131072
];
function macFp32(card) {
	return card.fp32 * 1e12 / 2;
}
function macInt8(card) {
	return macFp32(card) * 4;
}
function hasDp4a(card) {
	return card.arch !== "maxwell";
}
function kvFor(engine, input) {
	if (engine === "pascal" && input.packKv && input.kv !== "t3") return "t3";
	return input.kv;
}
function attended(profile, seq) {
	if (profile.attn === "qsa") return Math.min(seq, Math.max(1, profile.window + profile.topk));
	return seq;
}
function kvGigabytes(profile, kv, seq) {
	return 2 * profile.kvHeads * profile.headDim * KV_BYTES[kv] * profile.fullLayers * seq / GB;
}
function room(card) {
	return card.vram * .9;
}
function place(card, profile, kvGB, scratch) {
	let left = Math.max(0, room(card) - scratch);
	const dense = Math.min(profile.denseQ4, left);
	left -= dense;
	const kvOn = Math.min(kvGB, left);
	left -= kvOn;
	const cache = left;
	const spill = kvGB <= 0 ? 0 : 1 - kvOn / kvGB;
	const hot = profile.hotSet;
	return {
		dense,
		kvOn,
		cache,
		spill,
		miss: profile.expertActive <= 0 || hot <= 0 ? 0 : 1 - Math.min(1, cache / hot),
		used: scratch + dense + kvOn
	};
}
function decodeSchedule(engine, input, seq) {
	const { card, profile, cpuBw } = input;
	const kv = kvFor(engine, input);
	const seqEff = attended(profile, seq);
	const kvGB = kvGigabytes(profile, kv, seq);
	const spot = place(card, profile, kvGB, engine === "pascal" ? .05 : .16);
	const bpe = KV_BYTES[kv];
	const kvBytes = 2 * profile.kvHeads * profile.headDim * bpe * seqEff * profile.fullLayers;
	const spillBytes = kvBytes * spot.spill;
	const hitBytes = kvBytes - spillBytes;
	const macs = 2 * profile.qHeads * profile.headDim * seqEff * profile.fullLayers;
	const dp4a = engine === "pascal" && hasDp4a(card) && kv !== "f16";
	const long = seqEff >= 1024;
	const splits = engine === "pascal" && long ? Math.min(24, Math.max(1, Math.ceil(card.sms * 4 / Math.max(1, profile.kvHeads)))) : 1;
	const qBlocks = engine === "pascal" ? Math.max(profile.kvHeads, profile.qHeads) : profile.kvHeads;
	const occ = Math.min(1, (long && engine === "pascal" ? profile.kvHeads * splits : qBlocks) / card.sms);
	const alu = engine === "pascal" ? (dp4a ? .42 : .48) * Math.max(occ, .4) : (seqEff > 2048 ? .56 : seqEff > 256 ? .4 : .26) * occ;
	const peak = dp4a ? macInt8(card) : macFp32(card);
	const tCompute = macs / Math.max(1, peak * alu);
	const bwEff = engine === "pascal" ? .64 : .32;
	const tHit = hitBytes / (card.mem * GB * bwEff);
	const tSpill = spillBytes / (card.pcie * GB * .6);
	const tAttn = Math.max(tCompute, tHit) + tSpill;
	const weightEff = engine === "pascal" ? .68 : .38;
	const expertHit = profile.expertActive * (1 - spot.miss);
	const expertMiss = profile.expertActive * spot.miss;
	const denseMiss = Math.max(0, profile.denseQ4 - spot.dense);
	const tWeights = (profile.denseQ4 - denseMiss + expertHit) * GB / (card.mem * GB * weightEff) + denseMiss * GB / (card.pcie * GB * .55);
	const tCpu = cpuBw > 0 ? expertMiss * GB / (cpuBw * GB * (engine === "pascal" ? .62 : .34)) : 0;
	const tLaunch = engine === "pascal" ? profile.layers * 15e-7 : profile.layers * 7 * 5e-6;
	const tGpu = tAttn + tWeights + tLaunch;
	const sync = tCpu > 0 ? (engine === "pascal" ? .05 : .18) * Math.min(tCpu, tGpu) : 0;
	const seconds = Math.max(tCpu, tGpu) + sync;
	return {
		seconds,
		tokPerSec: seconds > 0 ? 1 / seconds : 0,
		parts: {
			attn: tAttn,
			weights: tWeights,
			cpu: tCpu,
			launch: tLaunch,
			spill: tSpill
		},
		spill: spot.spill,
		kvGB,
		cacheGB: spot.cache,
		miss: spot.miss,
		occ,
		seqEff,
		dp4a,
		usedGB: spot.used
	};
}
/** Batched verify of a 4-token draft. Returns null when it is not faster. */
function mtpDecode(plain) {
	const k = 4;
	const accepted = (1 - .66 ** k) / .33999999999999997;
	const cpu = plain.parts.cpu * 2.6500000000000004 * .88;
	const attn = plain.parts.attn * 1.12;
	const weights = plain.parts.weights * (.55 + .45 * Math.pow(k, .7));
	const launch = plain.parts.launch * 1.25;
	const gpu = attn + weights + launch;
	const sync = cpu > 0 ? .06 * Math.min(cpu, gpu) : 0;
	const seconds = (Math.max(cpu, gpu) + sync) / accepted;
	if (seconds >= plain.seconds * .98) return null;
	return {
		seconds,
		accepted,
		tokPerSec: 1 / seconds
	};
}
function prefill(engine, input) {
	const { card, profile, cpuBw, prompt } = input;
	const kv = kvFor(engine, input);
	const P = Math.max(1, prompt);
	const span = profile.attn === "qsa" ? Math.min(P, profile.window + profile.topk) : P;
	const macs = profile.attn === "qsa" ? 2 * profile.qHeads * profile.headDim * P * span * profile.fullLayers : profile.qHeads * profile.headDim * P * span * profile.fullLayers;
	const attnPeak = engine === "pascal" && hasDp4a(card) && kv !== "f16" ? macInt8(card) : macFp32(card);
	const tile = engine === "pascal" ? profile.headDim <= 128 ? 1 : .84 : profile.headDim >= 256 ? .68 : .8;
	const l2 = card.l2 < 1800 ? .9 : 1;
	const attnEff = (engine === "pascal" ? .38 : .24) * tile * l2;
	const tAttn = macs / Math.max(1, attnPeak * attnEff);
	const params = (profile.denseQ4 + profile.expertActive) / .5 * GB;
	const gemmPeak = hasDp4a(card) ? macInt8(card) : macFp32(card);
	const gemmEff = engine === "pascal" ? .46 : hasDp4a(card) ? .3 : .18;
	const tGemm = params * P / Math.max(1, gemmPeak * gemmEff);
	const spot = place(card, profile, kvGigabytes(profile, kv, P), engine === "pascal" ? .12 : Math.min(1.35, .28 + P / 2e4));
	const chunk = engine === "pascal" ? 2048 : 384;
	const chunks = Math.ceil(P / chunk);
	const touched = profile.hotSet > 0 ? Math.min(profile.hotSet, profile.expertActive * Math.min(P, chunk)) : 0;
	const cpuGB = touched * spot.miss * chunks;
	const gpuGB = touched * (1 - spot.miss) * chunks + profile.denseQ4 * chunks;
	const cpuEff = engine === "pascal" ? .55 : .3;
	const tCpu = cpuBw > 0 ? cpuGB * GB / (cpuBw * GB * cpuEff) : 0;
	const tLoad = gpuGB * GB / (card.mem * GB * (engine === "pascal" ? .58 : .36));
	const gpuTime = tAttn + Math.max(tGemm, tLoad);
	const sync = tCpu > 0 ? (engine === "pascal" ? .08 : .22) * Math.min(tCpu, gpuTime) : 0;
	const seconds = Math.max(tCpu, gpuTime) + sync;
	return {
		seconds,
		tokPerSec: P / Math.max(seconds, 1e-9),
		attn: tAttn,
		gemm: Math.max(tGemm, tLoad),
		cpu: tCpu,
		miss: spot.miss
	};
}
function fmtTok(n) {
	if (!Number.isFinite(n) || n <= 0) return "—";
	if (n >= 100) return Math.round(n).toLocaleString("ru-RU");
	if (n >= 10) return n.toFixed(1);
	return n.toFixed(2);
}
function fmtX(n) {
	if (!Number.isFinite(n) || n <= 0) return "—";
	const d = n >= 10 ? 1 : 2;
	return `${n.toFixed(d)}×`;
}
function fmtMs(seconds) {
	if (!Number.isFinite(seconds)) return "—";
	const ms = seconds * 1e3;
	if (ms >= 100) return `${ms.toFixed(0)} мс`;
	if (ms >= 10) return `${ms.toFixed(1)} мс`;
	return `${ms.toFixed(2)} мс`;
}
/** Warp flash-decode for sm_61, head_dim 128. One warp, one query, one sequence split. */
var FLASH_DECODE_CU = `// pascalstrata/flash_decode_dp4a.cu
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
var SCHEDULE_RS = `// pascalstrata/src/schedule.rs
// The step RustingStrata does not take on a 6 GB sm_61 card.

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
function mulberry(seed) {
	let s = seed >>> 0;
	return () => {
		s = s + 0x6d2b79f5 >>> 0;
		let t = s;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function quantize(row) {
	let peak = 0;
	for (let i = 0; i < row.length; i++) peak = Math.max(peak, Math.abs(row[i]));
	const scale = peak > 0 ? peak / 127 : 1;
	const q = new Int8Array(row.length);
	for (let i = 0; i < row.length; i++) {
		const r = Math.round(row[i] / scale);
		q[i] = r < -127 ? -127 : r > 127 ? 127 : r;
	}
	return {
		q,
		scale
	};
}
function attnFp32(q, k, v, seq, dim, out) {
	const scores = new Float32Array(seq);
	let max = -1e400;
	for (let t = 0; t < seq; t++) {
		let dot = 0;
		const off = t * dim;
		for (let d = 0; d < dim; d++) dot += q[d] * k[off + d];
		scores[t] = dot;
		if (dot > max) max = dot;
	}
	let sum = 0;
	for (let t = 0; t < seq; t++) {
		const e = Math.exp(scores[t] - max);
		scores[t] = e;
		sum += e;
	}
	const inv = 1 / sum;
	out.fill(0);
	for (let t = 0; t < seq; t++) {
		const p = scores[t] * inv;
		const off = t * dim;
		for (let d = 0; d < dim; d++) out[d] += p * v[off + d];
	}
}
function attnDp4a(q, qScale, k, kScale, v, vScale, seq, dim, out) {
	const scores = new Float32Array(seq);
	let max = -1e400;
	for (let t = 0; t < seq; t++) {
		let acc = 0;
		const off = t * dim;
		for (let d = 0; d < dim; d += 4) acc += q[d] * k[off + d] + q[d + 1] * k[off + d + 1] + q[d + 2] * k[off + d + 2] + q[d + 3] * k[off + d + 3];
		const dot = acc * qScale * kScale[t];
		scores[t] = dot;
		if (dot > max) max = dot;
	}
	let sum = 0;
	for (let t = 0; t < seq; t++) {
		const e = Math.exp(scores[t] - max);
		scores[t] = e;
		sum += e;
	}
	const inv = 1 / sum;
	out.fill(0);
	for (let t = 0; t < seq; t++) {
		const p = scores[t] * inv * vScale[t];
		const off = t * dim;
		for (let d = 0; d < dim; d++) out[d] += p * v[off + d];
	}
}
function median(xs) {
	const s = [...xs].sort((a, b) => a - b);
	return s[Math.floor(s.length / 2)] ?? 0;
}
function runMicro() {
	const seq = 1536;
	const dim = 128;
	const kvHeads = 4;
	const group = 4;
	const qHeads = 16;
	const rand = mulberry(4192);
	const kFp = new Float32Array(kvHeads * seq * dim);
	const vFp = new Float32Array(kvHeads * seq * dim);
	for (let i = 0; i < kFp.length; i++) {
		kFp[i] = rand() * 2 - 1;
		vFp[i] = rand() * 2 - 1;
	}
	const kQ = Array.from({ length: kvHeads }, () => new Int8Array(seq * dim));
	const vQ = Array.from({ length: kvHeads }, () => new Int8Array(seq * dim));
	const kScales = kQ.map(() => new Float32Array(seq));
	const vScales = vQ.map(() => new Float32Array(seq));
	for (let h = 0; h < kvHeads; h++) {
		const base = h * seq * dim;
		for (let t = 0; t < seq; t++) {
			const rowK = kFp.subarray(base + t * dim, base + (t + 1) * dim);
			const rowV = vFp.subarray(base + t * dim, base + (t + 1) * dim);
			const ks = quantize(rowK);
			const vs = quantize(rowV);
			kQ[h].set(ks.q, t * dim);
			vQ[h].set(vs.q, t * dim);
			kScales[h][t] = ks.scale;
			vScales[h][t] = vs.scale;
		}
	}
	const qFp = /* @__PURE__ */ new Float32Array(2048);
	for (let i = 0; i < qFp.length; i++) qFp[i] = rand() * 2 - 1;
	const qPack = Array.from({ length: qHeads }, (_, h) => quantize(qFp.subarray(h * dim, (h + 1) * dim)));
	const outA = new Float32Array(dim);
	const outB = new Float32Array(dim);
	let maxAbs = 0;
	let sq = 0;
	let n = 0;
	let checksum = 0;
	const timeFp = [];
	const timeDp = [];
	for (let rep = 0; rep < 3; rep++) {
		const t0 = performance.now();
		for (let h = 0; h < qHeads; h++) {
			const kv = Math.floor(h / group);
			attnFp32(qFp.subarray(h * dim, (h + 1) * dim), kFp.subarray(kv * seq * dim, (kv + 1) * seq * dim), vFp.subarray(kv * seq * dim, (kv + 1) * seq * dim), seq, dim, outA);
		}
		timeFp.push(performance.now() - t0);
		const t1 = performance.now();
		for (let h = 0; h < qHeads; h++) {
			const kv = Math.floor(h / group);
			attnDp4a(qPack[h].q, qPack[h].scale, kQ[kv], kScales[kv], vQ[kv], vScales[kv], seq, dim, outB);
			if (rep === 2) for (let d = 0; d < dim; d++) checksum += outB[d];
		}
		timeDp.push(performance.now() - t1);
	}
	for (let h = 0; h < qHeads; h++) {
		const kv = Math.floor(h / group);
		attnFp32(qFp.subarray(h * dim, (h + 1) * dim), kFp.subarray(kv * seq * dim, (kv + 1) * seq * dim), vFp.subarray(kv * seq * dim, (kv + 1) * seq * dim), seq, dim, outA);
		attnDp4a(qPack[h].q, qPack[h].scale, kQ[kv], kScales[kv], vQ[kv], vScales[kv], seq, dim, outB);
		for (let d = 0; d < dim; d++) {
			const e = Math.abs(outA[d] - outB[d]);
			if (e > maxAbs) maxAbs = e;
			sq += e * e;
			n++;
		}
	}
	const bytesFp32 = qHeads * seq * dim * 4 * 2;
	const bytesDp4a = kvHeads * seq * dim * 2;
	return {
		seq,
		dim,
		qHeads,
		kvHeads,
		fp32Ms: median(timeFp),
		dp4aMs: median(timeDp),
		maxAbs,
		rms: Math.sqrt(sq / Math.max(1, n)),
		bytesFp32,
		bytesDp4a,
		checksum
	};
}
var KV = [
	"q4",
	"q8",
	"t3",
	"f16"
];
function kLabel(n) {
	if (n >= 131072) return "131k";
	if (n >= 1024) return `${Math.round(n / 1024)}k`;
	return String(n);
}
function gb(n) {
	return `${n.toFixed(n >= 10 ? 1 : 2)} ГБ`;
}
function Workbench() {
	const [cardId, setCardId] = (0, import_react.useState)("1060");
	const [profileId, setProfileId] = (0, import_react.useState)("hybrid");
	const [kv, setKv] = (0, import_react.useState)("q4");
	const [cpuBw, setCpuBw] = (0, import_react.useState)(38);
	const [ctx, setCtx] = (0, import_react.useState)(131072);
	const [prompt, setPrompt] = (0, import_react.useState)(16384);
	const [packKv, setPackKv] = (0, import_react.useState)(true);
	const [mtpOn, setMtpOn] = (0, import_react.useState)(true);
	const [ChartView, setChartView] = (0, import_react.useState)(null);
	const [src, setSrc] = (0, import_react.useState)("cu");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [micro, setMicro] = (0, import_react.useState)(null);
	const [microBusy, setMicroBusy] = (0, import_react.useState)(false);
	const card = CARDS.find((c) => c.id === cardId) ?? CARDS[0];
	const profile = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];
	const input = {
		card,
		profile,
		kv,
		packKv,
		cpuBw,
		ctx,
		prompt
	};
	const strata = decodeSchedule("strata", input, ctx);
	const pascal = decodeSchedule("pascal", input, ctx);
	const mtp = mtpDecode(pascal);
	const live = mtpOn && mtp ? mtp.tokPerSec : pascal.tokPerSec;
	const ppS = prefill("strata", input);
	const ppP = prefill("pascal", input);
	const decodeX = live / Math.max(1e-9, strata.tokPerSec);
	const prefillX = ppP.tokPerSec / Math.max(1e-9, ppS.tokPerSec);
	const pk = kvFor("pascal", input);
	(0, import_react.useEffect)(() => {
		let dead = false;
		import("./decode-chart-Zvg8sODJ.mjs").then((m) => {
			if (!dead) setChartView(() => m.DecodeChart);
		});
		return () => {
			dead = true;
		};
	}, []);
	const rows = (0, import_react.useMemo)(() => {
		const picked = CARDS.find((c) => c.id === cardId) ?? CARDS[0];
		const shape = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];
		return CONTEXT_TICKS.map((c) => {
			const plan = {
				card: picked,
				profile: shape,
				kv,
				packKv,
				cpuBw,
				ctx: c,
				prompt
			};
			const s = decodeSchedule("strata", plan, c);
			const p = decodeSchedule("pascal", plan, c);
			const spec = mtpDecode(p);
			return {
				label: kLabel(c),
				strata: s.tokPerSec,
				pascal: p.tokPerSec,
				mtp: spec?.tokPerSec ?? null
			};
		});
	}, [
		cardId,
		profileId,
		kv,
		packKv,
		cpuBw,
		prompt
	]);
	const maxStep = Math.max(strata.seconds, pascal.seconds);
	const source = src === "cu" ? FLASH_DECODE_CU : SCHEDULE_RS;
	const nearUser = card.id === "1060" && profile.id === "hybrid" && kv === "q4" && ctx >= 98304;
	function copySource() {
		navigator.clipboard.writeText(source).then(() => {
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1200);
		});
	}
	function runKernel() {
		setMicroBusy(true);
		window.setTimeout(() => {
			setMicro(runMicro());
			setMicroBusy(false);
		}, 30);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 md:px-6 md:py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex flex-col gap-3 border-b border-line pb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-balance font-mono text-2xl tracking-tight md:text-3xl",
							children: ["Pascal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-brass",
								children: "Strata"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-muted",
							children: "sm_61 · без тензорных ядер · dp4a"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "max-w-3xl text-pretty text-sm leading-relaxed text-muted md:text-base",
						children: [
							"Расписание prefill и decode для Pascal и соседних старых карт. На GTX 1060 6GB RustingStrata упирается в FP32 attention: у потребительского Pascal",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: "f16×2 в 64 раза медленнее FP32"
							}),
							", а длинный шаг будит не все SM. Цифры ниже — крыша по шине и ALU, не прогон вашей карты."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-start gap-6 lg:grid-cols-[18rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "flex flex-col gap-4 border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
								label: "Карта",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "w-full border border-line bg-bg px-3 py-2 text-sm",
									value: cardId,
									onChange: (e) => setCardId(e.target.value),
									children: CARDS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c.id,
										children: c.name
									}, c.id))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-muted",
									children: card.note
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
								label: "Профиль модели",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "w-full border border-line bg-bg px-3 py-2 text-sm",
									value: profileId,
									onChange: (e) => setProfileId(e.target.value),
									children: PROFILES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-muted",
									children: profile.blurb
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "KV у RustingStrata",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-1",
									children: KV.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": kv === k,
										onClick: () => setKv(k),
										className: kv === k ? "border border-brass bg-bg px-1 py-2 font-mono text-xs text-brass" : "border border-line bg-bg px-1 py-2 font-mono text-xs text-muted",
										children: k.toUpperCase()
									}, k))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Контекст decode",
								value: ctx,
								min: 1024,
								max: 131072,
								step: 1024,
								display: kLabel(ctx),
								onChange: setCtx
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Длина prefill",
								value: prompt,
								min: 512,
								max: 131072,
								step: 512,
								display: kLabel(prompt),
								onChange: setPrompt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Память CPU",
								value: cpuBw,
								min: 16,
								max: 80,
								step: 1,
								display: `${cpuBw} ГБ/с`,
								onChange: setCpuBw
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									on: packKv,
									title: "T3 KV в PascalStrata",
									text: "50 байт на 128 значений. Кэш остаётся на карте, эксперты не вытесняются.",
									set: setPackKv
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									on: mtpOn,
									title: "MTP, 4 черновика",
									text: "Проверка батчем: KV читается один раз. Принятие ~2.4 токена на шаг при p=0.66.",
									set: setMtpOn
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "flex min-w-0 flex-col gap-5",
						children: [
							nearUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted",
								children: [
									"Этот режим — ваш: 1060, Q4, 131k, гибридный MoE. Базовый decode выходит",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-fg",
										children: [fmtTok(strata.tokPerSec), " tok/s"]
									}),
									", рядом с замером ~20."
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted",
								children: "Крыша пересчитана под выбранную карту. Замер ~20 tok/s относится к 1060 / Q4 / 131k, не к этой точке."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										kicker: "RustingStrata",
										value: fmtTok(strata.tokPerSec),
										unit: "tok/s decode",
										detail: fmtMs(strata.seconds),
										tone: "rust"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										kicker: "PascalStrata",
										value: fmtTok(pascal.tokPerSec),
										unit: "tok/s без MTP",
										detail: `${fmtX(pascal.tokPerSec / strata.tokPerSec)} к шагу Strata`,
										tone: "brass"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										kicker: mtpOn ? "PascalStrata + MTP" : "MTP выключен",
										value: fmtTok(live),
										unit: "tok/s decode",
										detail: mtpOn && mtp ? `${fmtX(decodeX)} · ${mtp.accepted.toFixed(2)} токена / шаг` : mtp ? "включите, чтобы увидеть проверку черновика" : "на этом шаге MTP не быстрее ядра",
										tone: "brass"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 border border-line bg-surface p-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-muted",
										children: ["Prefill ", kLabel(prompt)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-mono text-2xl tabular-nums text-rust",
										children: [fmtTok(ppS.tokPerSec), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 text-sm text-brass",
											children: fmtTok(ppP.tokPerSec)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted",
										children: [
											"Strata → PascalStrata, ",
											fmtX(prefillX),
											". Короткий промпт уже близок к шине: Strata и так делает dp4a GEMM. Длинный prefill упирается в FP32 attention."
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-end gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarRow, {
											label: "Strata",
											seconds: strata.seconds,
											parts: strata.parts,
											max: maxStep
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarRow, {
											label: "Pascal",
											seconds: pascal.seconds,
											parts: pascal.parts,
											max: maxStep
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono text-xs text-muted",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-brass",
													children: "внимание"
												}),
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "веса"
												}),
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-rust",
													children: "CPU эксперты"
												}),
												" · ",
												"запуски"
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "border border-line bg-surface p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "font-mono text-xs text-muted",
											children: [
												"VRAM ",
												card.vram,
												" ГБ"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
											className: "mt-3 grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "KV Strata"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "text-right",
													children: gb(strata.kvGB)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
													className: "text-muted",
													children: ["KV Pascal ", KV_LABEL[pk]]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "text-right text-brass",
													children: gb(pascal.kvGB)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "Кэш экспертов"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
													className: "text-right",
													children: [
														gb(strata.cacheGB),
														" → ",
														gb(pascal.cacheGB)
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "Промах экспертов"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
													className: "text-right",
													children: [
														Math.round(strata.miss * 100),
														"% → ",
														Math.round(pascal.miss * 100),
														"%"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "KV по PCIe"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
													className: "text-right",
													children: [
														Math.round(strata.spill * 100),
														"% → ",
														Math.round(pascal.spill * 100),
														"%"
													]
												})
											]
										}),
										strata.spill > .05 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-3 text-xs leading-relaxed text-rust",
											children: [
												"Часть KV не влезла. Каждый токен дочитывает её по PCIe (~",
												card.pcie,
												" ГБ/с), не по шине карты (",
												card.mem,
												" ГБ/с)."
											]
										}) : null
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "border border-line bg-surface p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "font-mono text-xs text-muted",
											children: [
												"SM заняты · ",
												card.sms,
												" шт · внимание decode"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 text-xs text-muted",
											children: [
												"Strata: один блок на KV-голову (",
												profile.kvHeads,
												"). PascalStrata режет последовательность, пока не встанут все SM",
												pascal.dp4a ? ", и считает QK через dp4a" : "",
												".",
												!hasDp4a(card) ? " На Maxwell dp4a нет — остаётся FP32." : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-col gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmRow, {
												label: "Strata",
												sms: card.sms,
												occ: strata.occ,
												tone: "rust"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmRow, {
												label: "Pascal",
												sms: card.sms,
												occ: pascal.occ,
												tone: "brass"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-3 font-mono text-xs text-muted",
											children: [
												"эффективный контекст внимания ",
												kLabel(strata.seqEff),
												profile.attn === "qsa" ? " (окно + top-k, не весь кэш)" : ""
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "border border-line bg-surface p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex flex-wrap items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-mono text-xs text-muted",
										children: "Decode tok/s от длины контекста"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-rust",
												children: "Strata"
											}),
											"  ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-brass",
												children: "Pascal"
											}),
											mtpOn ? "  MTP" : ""
										]
									})]
								}), ChartView ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartView, {
									rows,
									showMtp: mtpOn
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 bg-bg" })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
							title: "Attention на dp4a, не на fp16",
							body: "Документация RustingStrata прямо пишет: на sm_61 prefill attention идёт в FP32, потому что f16×2 мёртв, а dp4a используется в GEMM весов. PascalStrata квантует Q и K в int8 с масштабом на голову и собирает скаляр через __dp4a. Softmax остаётся FP32. На Maxwell этого пути нет."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
							title: "Flash-decode на все SM",
							body: "У GQA четыре KV-головы и десять SM на 1060 — шесть процессоров спят, пока один блок везёт всю длину. Ядро запускает несколько сплитов на голову, каждый варп держит свои 4 канала из 128 и отдаёт частичный softmax. Сведение — второй маленький запуск."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
							title: "T3 не ради красоты, а ради экспертов",
							body: "На 6 ГБ при 131k Q8-кэш съедает слоты горячих экспертов, и MoE падает в RAM. T3 (50 байт на 128 значений) оставляет кэш на карте. Prefill при этом не занимает гигабайт scratch: на маленькой карте выгоднее короткий чанк и живые эксперты, чем длинный чанк и CPU."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
							title: "MTP, когда шаг уже на GPU",
							body: "Черновик из 4 токенов проверяется одним проходом: K и V читаются один раз на пачку, а не четыре. Если шаг всё ещё сидит на CPU-экспертах, принятие не окупается — планировщик это показывает и MTP не рисует как выигрыш."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-4 border border-line bg-surface p-4 lg:grid-cols-[1fr_1.2fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-mono text-sm",
								children: "Микроядро dp4a"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm leading-relaxed text-muted",
								children: [
									"Настоящий проход внимания: FP32 против int8 dot-4, ",
									micro ? micro.qHeads : 16,
									" голов,",
									" ",
									"dim ",
									micro ? micro.dim : 128,
									", длина ",
									micro ? micro.seq : 1536,
									". Это браузер, не 1060. Смысл прогона — ошибка квантования и сколько байт KV двигается на группу голов."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: runKernel,
								disabled: microBusy,
								className: "w-fit border border-brass bg-bg px-4 py-2 text-sm text-brass disabled:opacity-50",
								children: microBusy ? "Считает…" : "Прогнать ядро"
							}),
							micro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "max |Δ| выхода"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-right",
										children: micro.maxAbs.toExponential(2)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "RMS ошибки"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-right",
										children: micro.rms.toExponential(2)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Байт KV, FP32 путь"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "text-right",
										children: [(micro.bytesFp32 / 1024).toFixed(0), " КБ"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Байт KV, dp4a"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "text-right text-brass",
										children: [(micro.bytesDp4a / 1024).toFixed(0), " КБ"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Время в браузере"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "text-right",
										children: [
											micro.fp32Ms.toFixed(0),
											" / ",
											micro.dp4aMs.toFixed(0),
											" мс"
										]
									})
								]
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": src === "cu",
									onClick: () => setSrc("cu"),
									className: src === "cu" ? "border border-brass px-3 py-2 font-mono text-xs text-brass" : "border border-line px-3 py-2 font-mono text-xs text-muted",
									children: "flash_decode_dp4a.cu"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": src === "rs",
									onClick: () => setSrc("rs"),
									className: src === "rs" ? "border border-brass px-3 py-2 font-mono text-xs text-brass" : "border border-line px-3 py-2 font-mono text-xs text-muted",
									children: "schedule.rs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: copySource,
									className: "ml-auto border border-line px-3 py-2 font-mono text-xs text-muted",
									children: copied ? "Скопировано" : "Копировать"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "max-h-96 overflow-auto border border-line bg-bg p-3 font-mono text-xs leading-relaxed text-fg",
							children: source
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "border-t border-line pt-4 text-xs leading-relaxed text-muted",
					children: "Крыша не обещает бит-в-бит GGUF и не заменяет прогон. Она фиксирует, куда на sm_61 девается шаг: FP32 attention, недогруз SM, вытеснение экспертов, PCIe, если KV не влез. P40 в списке карт — ориентир из публичных замеров RustingStrata, не калибровка этой модели."
				})
			]
		})
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-xs text-muted",
			children: label
		}), children]
	});
}
function Slider({ label, value, min, max, step, display, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-baseline justify-between gap-2 font-mono text-xs text-muted",
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums text-fg",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			step,
			value,
			onChange: (e) => onChange(Number(e.target.value)),
			className: "w-full"
		})]
	});
}
function Toggle({ on, title, text, set }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": on,
		onClick: () => set(!on),
		className: "border border-line bg-bg px-3 py-2 text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center justify-between gap-2 font-mono text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: on ? "text-brass" : "text-muted",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: on ? "вкл" : "выкл"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-1 block text-xs leading-relaxed text-muted",
			children: text
		})]
	});
}
function Stat({ kicker, value, unit, detail, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-muted",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-2 font-mono text-4xl tabular-nums ${tone === "brass" ? "text-brass" : "text-rust"}`,
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xs text-fg",
				children: unit
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs leading-relaxed text-muted",
				children: detail
			})
		]
	});
}
function BarRow({ label, seconds, parts, max }) {
	const segs = [
		{
			k: "attn",
			v: parts.attn,
			cls: "bg-brass"
		},
		{
			k: "weights",
			v: parts.weights,
			cls: "bg-fg"
		},
		{
			k: "cpu",
			v: parts.cpu,
			cls: "bg-rust"
		},
		{
			k: "launch",
			v: parts.launch,
			cls: "bg-muted"
		}
	];
	const sum = segs.reduce((a, s) => a + s.v, 0) || 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[4.5rem_1fr] items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-3 w-full bg-bg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-3",
				style: { width: `${max > 0 ? seconds / max * 100 : 0}%` },
				children: segs.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: s.cls,
					style: { width: `${s.v / sum * 100}%` }
				}, s.k))
			})
		})]
	});
}
function SmRow({ label, sms, occ, tone }) {
	const lit = Math.round(occ * sms);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 flex justify-between font-mono text-xs text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tabular-nums",
			children: [
				lit,
				"/",
				sms
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-1",
		children: Array.from({ length: sms }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-3 ${i < lit ? tone === "brass" ? "bg-brass" : "bg-rust" : "bg-bg"}` }, i))
	})] });
}
function Note({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "border border-line bg-surface p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-balance font-mono text-sm text-brass",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-pretty text-muted",
			children: body
		})]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workbench, {});
}
export { fmtTok as n, routes_exports as t };
