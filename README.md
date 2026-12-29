# Strata-Pascal

Pure-Rust GGUF inference engine tuned for **NVIDIA Pascal** (`sm_60`/`sm_61`: GTX 10xx, GTX 16xx, Tesla P40/P100),
for MoE models that do not fit in VRAM. Experts that miss VRAM stream from RAM/disk and compute on the CPU while the
GPU runs the rest — no C++ build step, no ggml. CUDA kernels are compiled at first run with NVRTC, so there is no
`nvcc` dependency at build time. Based on [RustingStrata](LICENSE.md) by Vasyl Trefilov.

## Why a Pascal fork

Pascal is the last consumer architecture without fast FP16: `h2/h4fma` f16x2 math runs at 1/64 rate, there is no
`cp.async`, no bf16, and 6 GB of VRAM. The stock attention dequant path (`ldkv` with f16x2) and FP32 decode-attention
grind on it. Strata-Pascal moves both hot paths to integers:

- **`__dp4a` int8 decode-attention** for the `q8_0` and `q4_0` KV caches. Q is quantized to int8 per head, K codes are
  read as raw int8 bytes (q8_0) or unpacked from nibbles into int8 codes in registers (q4_0), and four dot-products
  per instruction run on the integer units. Online softmax and the FP32 `V` accumulation never touch f16x2, so nothing
  goes through the slow 1/64-rate path. Grid, split buffer and `attn_merge` are identical to the FP32 kernels, so
  split-KV decode, GQA (`G = 2/4/8`) and `hd = 128/256` work unchanged.
- **dp4a GEMM paths** for quantized weights (`gemmi_q4_k`, `gemmis_q8_0`) instead of the dequant-and-FMA loops.
- **MoE expert offload**: VRAM → RAM → disk, with the CPU expert lane overlapping GPU attention; profiled per-model
  and calibrated (`calibrate`).
- **Web UI** (`web/`): chat, settings and the roofline scheduling workbench served by `serve`, plus an
  OpenAI/Anthropic-compatible API.

The dp4a attention kernels activate automatically on Pascal when the KV cache is `q8_0`/`q4_0` and the layer is dense
attention; models with a QSA indexer (`qwen4exp`) keep the sparse-attention path. `STRATA_NO_DP4A=1` turns the whole
dp4a lane off.

## Build

Requirements: Rust (MSVC toolchain on Windows), a CUDA installation providing `nvrtc64_120_0.dll` (12.x) for the
runtime kernel compile, Node only for the web UI.

```sh
cargo build --release                     # target/release/strata-pascal(.exe)
cd web && npm install && npm run build    # optional: web/dist for the `serve` UI
```

First GPU run compiles the kernels with NVRTC (~5 min, cached); `--gpu` picks CUDA or Vulkan.

```sh
# generate
target/release/strata-pascal generate --gpu --model model.gguf --ctx 8192 --kv q4 --prompt "..." -n 256

# OpenAI-compatible server with the web UI at /
target/release/strata-pascal serve --gpu --models-dir D:\models

# prefill / decode benchmark
target/release/strata-pascal bench --gpu --model model.gguf --kv q4 --pp 512,4096 --tg 128 --reps 2
```

## Numbers

GTX 1060 6 GB (Pascal `sm_61`), CUDA 12.9. Greedy, real files, no cherry-picking.

**Decode-attention kernels** (`attn_decode_dp4a_*` vs the FP32 fallback, 32 Q / 8 KV heads, `hd = 128`, the full
decode step incl. `attn_merge`, tokens/s). The kernel-level bench is also reproducible:
`STRATA_DP4A_BENCH=1 cargo test --release --lib cuda_attn_dp4a_throughput -- --nocapture`.

| KV cache | ctx | fallback tok/s | dp4a tok/s | speedup |
|---|---|---|---|---|
| q8_0 | 8 192 | 245 | 2 463 | **×10.0** |
| q8_0 | 32 768 | 62 | 668 | **×10.8** |
| q8_0 (GQA regime) | 32 768 | 222 | 1 109 | ×5.0 |
| q4_0 | 8 192 | 1 242 | 1 907 | ×1.5 |
| q4_0 | 32 768 | 322 | 513 | **×1.6** |
| q4_0 (GQA regime) | 32 768 | 768 | 1 239 | ×1.6 |

Parity against the FP32 kernels on device: `max_abs ≤ 1.6e-5`, relative RMS ≤ 4e-4 at `hd = 128/256`, both GQA
regimes, odd contexts (crossing split bounds).

**End to end** — Qwen4-35B-A3B (`qwen4exp`, IQ3_XXS GGUF, 26 GB, 256 experts, top-8, on disk/RAM), `--gpu --kv q4`.
This model's attention is QSA-indexed, so the dp4a effect here is the GEMM lane (prefill); decode is bound by CPU
expert traffic (~9 GB/s at 24 tok/s), where attention kernels do not show. `STRATA_NO_DP4A=1` disables the lane:

| kv | mode | pp 512 prefill | pp 4096 prefill | decode (tg 128 @ pp 4096) |
|---|---|---|---|---|
| q8_0 | dp4a | 251.9 tok/s | 281.0 tok/s | 22.8 tok/s |
| q8_0 | `STRATA_NO_DP4A=1` | 74.5 | 82.3 | 23.6 |
| q4_0 | dp4a | 261.7 tok/s | 308.7 tok/s | 24.4 tok/s |
| q4_0 | `STRATA_NO_DP4A=1` | 77.8 | 83.9 | 24.1 |

**×3.4–3.7 prefill** from the dp4a lane on the same 6 GB card; decode stays ~24 tok/s behind the CPU experts.

## Layout

- `src/cuda/kernels.cu` — device source (NVRTC/HIP), including `attn_decode_dp4a_t` and the dp4a GEMM kernels.
- `src/cuda/mod.rs` — kernel loading (NVRTC for the device architecture), dispatch, dp4a gating, tests.
- `web/` — the Strata-Pascal UI (chat + roofline workbench), built into `web/dist`.
- `docs/` — upstream model and usage notes.

## License

See [LICENSE.md](LICENSE.md). The original author (Vasyl Trefilov) and the RustingStrata name must stay credited.
