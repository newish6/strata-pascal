/**
 * PascalStrata schedule model.
 *
 * A roofline, not a measurement from a GTX 1060. Two schedules:
 * - strata: RustingStrata on sm_61 as documented (FP32 attention, dp4a only
 *   in the prefill GEMM, 48 KB tiles, one block per KV head, experts evicted
 *   when the prefill scratch grows).
 * - pascal: dp4a attention, flash-decode across every SM, packed KV, experts
 *   kept resident, MTP verify that re-reads KV once.
 */

export type Arch = "maxwell" | "pascal" | "turing";

export type CardSpec = {
  id: string;
  name: string;
  arch: Arch;
  sms: number;
  /** Peak FP32, TFLOP/s (FMA counted as 2). */
  fp32: number;
  /** DRAM, GB/s. */
  mem: number;
  vram: number;
  /** L2, KB. */
  l2: number;
  /** Usable shared memory per block, KB. */
  smem: number;
  /** Practical PCIe, GB/s. */
  pcie: number;
  note: string;
};

export type AttnMode = "dense" | "hybrid" | "qsa";
export type KvKind = "f16" | "q8" | "q4" | "t3";
export type EngineId = "strata" | "pascal";

export type Profile = {
  id: string;
  name: string;
  blurb: string;
  layers: number;
  fullLayers: number;
  attn: AttnMode;
  qHeads: number;
  kvHeads: number;
  headDim: number;
  /** Expert bytes touched per token at Q4, GB, if the expert is not resident. */
  expertActive: number;
  /** Hot-expert working set, GB. Cache this and the CPU falls off the step. */
  hotSet: number;
  /** Attention projections + shared FFN at Q4, GB. */
  denseQ4: number;
  window: number;
  topk: number;
};

export const CARDS: CardSpec[] = [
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
    note: "GP106 · sm_61 · 10 SM · fp16×2 = 1/64 FP32",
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
    note: "GP107 · sm_61 · узкая шина",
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
    note: "GP104 · sm_61",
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
    note: "GP104 · sm_61",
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
    note: "GP102 · sm_61",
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
    note: "GP102 · карта из публичных замеров RustingStrata",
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
    note: "GM204 · sm_52 · нет __dp4a",
  },
  {
    id: "1660s",
    name: "GTX 1660 SUPER 6GB",
    arch: "turing",
    sms: 22,
    fp32: 5.0,
    mem: 336,
    vram: 6,
    l2: 1536,
    smem: 64,
    pcie: 12,
    note: "TU116 · без тензорных ядер · fp16×2 честный",
  },
];

export const PROFILES: Profile[] = [
  {
    id: "hybrid",
    name: "MoE 35B-A3B, длинный KV",
    blurb:
      "Гибрид класса Qwen3.6: 24 слоя полного внимания, эксперты живут в кэше, пока KV их не вытеснит. На 6 ГБ это и есть стена 131k.",
    layers: 48,
    fullLayers: 24,
    attn: "hybrid",
    qHeads: 16,
    kvHeads: 4,
    headDim: 128,
    expertActive: 0.72,
    hotSet: 2.6,
    denseQ4: 0.48,
    window: 0,
    topk: 0,
  },
  {
    id: "qsa",
    name: "MoE, sparse QSA",
    blurb:
      "Полные слои читают окно и top-k, а не весь кэш. Decode почти плоский по длине; prefill упирается в экспертов и gather.",
    layers: 48,
    fullLayers: 16,
    attn: "qsa",
    qHeads: 16,
    kvHeads: 2,
    headDim: 256,
    expertActive: 0.9,
    hotSet: 3.2,
    denseQ4: 0.55,
    window: 512,
    topk: 64,
  },
  {
    id: "dense4",
    name: "Плотный 4B",
    blurb:
      "Все слои плотные, экспертов нет. На P40 RustingStrata публиковал ~34 tok/s decode на коротком контексте.",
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
    topk: 0,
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
    topk: 0,
  },
];

export const KV_BYTES: Record<KvKind, number> = {
  f16: 2,
  q8: 1.0625,
  q4: 0.5625,
  t3: 50 / 128,
};

export const KV_LABEL: Record<KvKind, string> = {
  f16: "FP16",
  q8: "Q8",
  q4: "Q4",
  t3: "T3 · 50 Б / 128",
};

const GB = 1e9;

export type Parts = {
  attn: number;
  weights: number;
  cpu: number;
  launch: number;
  spill: number;
};

export type StepResult = {
  seconds: number;
  tokPerSec: number;
  parts: Parts;
  spill: number;
  kvGB: number;
  cacheGB: number;
  miss: number;
  occ: number;
  seqEff: number;
  dp4a: boolean;
  usedGB: number;
};

export type PrefillResult = {
  seconds: number;
  tokPerSec: number;
  attn: number;
  gemm: number;
  cpu: number;
  miss: number;
};

export type PlanInput = {
  card: CardSpec;
  profile: Profile;
  /** KV layout used by the baseline schedule. */
  kv: KvKind;
  /** PascalStrata stores a tighter KV when this is on. */
  packKv: boolean;
  cpuBw: number;
  ctx: number;
  prompt: number;
};

export const CONTEXT_TICKS = [1024, 2048, 4096, 8192, 16384, 32768, 65536, 98304, 131072];

function macFp32(card: CardSpec): number {
  return (card.fp32 * 1e12) / 2;
}

function macInt8(card: CardSpec): number {
  return macFp32(card) * 4;
}

export function hasDp4a(card: CardSpec): boolean {
  return card.arch !== "maxwell";
}

export function kvFor(engine: EngineId, input: PlanInput): KvKind {
  if (engine === "pascal" && input.packKv && input.kv !== "t3") return "t3";
  return input.kv;
}

export function attended(profile: Profile, seq: number): number {
  if (profile.attn === "qsa") return Math.min(seq, Math.max(1, profile.window + profile.topk));
  return seq;
}

export function kvGigabytes(profile: Profile, kv: KvKind, seq: number): number {
  const line = 2 * profile.kvHeads * profile.headDim * KV_BYTES[kv] * profile.fullLayers;
  return (line * seq) / GB;
}

function room(card: CardSpec): number {
  return card.vram * 0.9;
}

function place(card: CardSpec, profile: Profile, kvGB: number, scratch: number) {
  let left = Math.max(0, room(card) - scratch);
  const dense = Math.min(profile.denseQ4, left);
  left -= dense;
  const kvOn = Math.min(kvGB, left);
  left -= kvOn;
  const cache = left;
  const spill = kvGB <= 0 ? 0 : 1 - kvOn / kvGB;
  const hot = profile.hotSet;
  const miss =
    profile.expertActive <= 0 || hot <= 0 ? 0 : 1 - Math.min(1, cache / hot);
  return { dense, kvOn, cache, spill, miss, used: scratch + dense + kvOn };
}

export function decodeSchedule(engine: EngineId, input: PlanInput, seq: number): StepResult {
  const { card, profile, cpuBw } = input;
  const kv = kvFor(engine, input);
  const seqEff = attended(profile, seq);
  const kvGB = kvGigabytes(profile, kv, seq);
  const scratch = engine === "pascal" ? 0.05 : 0.16;
  const spot = place(card, profile, kvGB, scratch);

  const bpe = KV_BYTES[kv];
  const kvBytes = 2 * profile.kvHeads * profile.headDim * bpe * seqEff * profile.fullLayers;
  const spillBytes = kvBytes * spot.spill;
  const hitBytes = kvBytes - spillBytes;
  const macs = 2 * profile.qHeads * profile.headDim * seqEff * profile.fullLayers;

  const dp4a = engine === "pascal" && hasDp4a(card) && kv !== "f16";
  const long = seqEff >= 1024;
  const splits =
    engine === "pascal" && long
      ? Math.min(24, Math.max(1, Math.ceil((card.sms * 4) / Math.max(1, profile.kvHeads))))
      : 1;
  const qBlocks = engine === "pascal" ? Math.max(profile.kvHeads, profile.qHeads) : profile.kvHeads;
  const occ = Math.min(1, (long && engine === "pascal" ? profile.kvHeads * splits : qBlocks) / card.sms);
  const inner = seqEff > 2048 ? 0.56 : seqEff > 256 ? 0.4 : 0.26;
  const alu = engine === "pascal" ? (dp4a ? 0.42 : 0.48) * Math.max(occ, 0.4) : inner * occ;
  const peak = dp4a ? macInt8(card) : macFp32(card);
  const tCompute = macs / Math.max(1, peak * alu);
  const bwEff = engine === "pascal" ? 0.64 : 0.32;
  const tHit = hitBytes / (card.mem * GB * bwEff);
  const tSpill = spillBytes / (card.pcie * GB * 0.6);
  const tAttn = Math.max(tCompute, tHit) + tSpill;

  const weightEff = engine === "pascal" ? 0.68 : 0.38;
  const expertHit = profile.expertActive * (1 - spot.miss);
  const expertMiss = profile.expertActive * spot.miss;
  const denseMiss = Math.max(0, profile.denseQ4 - spot.dense);
  const denseHit = profile.denseQ4 - denseMiss;
  const hitGB = denseHit + expertHit;
  const tWeights =
    (hitGB * GB) / (card.mem * GB * weightEff) +
    (denseMiss * GB) / (card.pcie * GB * 0.55);
  const tCpu = cpuBw > 0 ? (expertMiss * GB) / (cpuBw * GB * (engine === "pascal" ? 0.62 : 0.34)) : 0;

  const tLaunch = engine === "pascal" ? profile.layers * 1.5e-6 : profile.layers * 7 * 5e-6;
  const tGpu = tAttn + tWeights + tLaunch;
  const sync = tCpu > 0 ? (engine === "pascal" ? 0.05 : 0.18) * Math.min(tCpu, tGpu) : 0;
  const seconds = Math.max(tCpu, tGpu) + sync;

  return {
    seconds,
    tokPerSec: seconds > 0 ? 1 / seconds : 0,
    parts: { attn: tAttn, weights: tWeights, cpu: tCpu, launch: tLaunch, spill: tSpill },
    spill: spot.spill,
    kvGB,
    cacheGB: spot.cache,
    miss: spot.miss,
    occ,
    seqEff,
    dp4a,
    usedGB: spot.used,
  };
}

/** Batched verify of a 4-token draft. Returns null when it is not faster. */
export function mtpDecode(plain: StepResult): { seconds: number; accepted: number; tokPerSec: number } | null {
  const k = 4;
  const a = 0.66;
  const accepted = (1 - a ** k) / (1 - a);
  const cpu = plain.parts.cpu * (0.45 + 0.55 * k) * 0.88;
  const attn = plain.parts.attn * 1.12;
  const weights = plain.parts.weights * (0.55 + 0.45 * Math.pow(k, 0.7));
  const launch = plain.parts.launch * 1.25;
  const gpu = attn + weights + launch;
  const sync = cpu > 0 ? 0.06 * Math.min(cpu, gpu) : 0;
  const step = Math.max(cpu, gpu) + sync;
  const seconds = step / accepted;
  if (seconds >= plain.seconds * 0.98) return null;
  return { seconds, accepted, tokPerSec: 1 / seconds };
}

export function prefill(engine: EngineId, input: PlanInput): PrefillResult {
  const { card, profile, cpuBw, prompt } = input;
  const kv = kvFor(engine, input);
  const P = Math.max(1, prompt);
  const span = profile.attn === "qsa" ? Math.min(P, profile.window + profile.topk) : P;
  const macs =
    profile.attn === "qsa"
      ? 2 * profile.qHeads * profile.headDim * P * span * profile.fullLayers
      : profile.qHeads * profile.headDim * P * span * profile.fullLayers;

  const dp4a = engine === "pascal" && hasDp4a(card) && kv !== "f16";
  const attnPeak = dp4a ? macInt8(card) : macFp32(card);
  const tile = engine === "pascal" ? (profile.headDim <= 128 ? 1 : 0.84) : profile.headDim >= 256 ? 0.68 : 0.8;
  const l2 = card.l2 < 1800 ? 0.9 : 1;
  const attnEff = (engine === "pascal" ? 0.38 : 0.24) * tile * l2;
  const tAttn = macs / Math.max(1, attnPeak * attnEff);

  const params = ((profile.denseQ4 + profile.expertActive) / 0.5) * GB;
  const gemmPeak = hasDp4a(card) ? macInt8(card) : macFp32(card);
  const gemmEff = engine === "pascal" ? 0.46 : hasDp4a(card) ? 0.3 : 0.18;
  const tGemm = (params * P) / Math.max(1, gemmPeak * gemmEff);

  // A prefill chunk applies each hot expert as a GEMM, so weights move once
  // per chunk, not once per token. Strata's large scratch evicts that cache.
  const endKv = kvGigabytes(profile, kv, P);
  const scratch = engine === "pascal" ? 0.12 : Math.min(1.35, 0.28 + P / 20000);
  const spot = place(card, profile, endKv, scratch);
  const chunk = engine === "pascal" ? 2048 : 384;
  const chunks = Math.ceil(P / chunk);
  const touched = profile.hotSet > 0 ? Math.min(profile.hotSet, profile.expertActive * Math.min(P, chunk)) : 0;
  const cpuGB = touched * spot.miss * chunks;
  const gpuGB = touched * (1 - spot.miss) * chunks + profile.denseQ4 * chunks;
  const cpuEff = engine === "pascal" ? 0.55 : 0.3;
  const tCpu = cpuBw > 0 ? (cpuGB * GB) / (cpuBw * GB * cpuEff) : 0;
  const tLoad = (gpuGB * GB) / (card.mem * GB * (engine === "pascal" ? 0.58 : 0.36));
  const gpuTime = tAttn + Math.max(tGemm, tLoad);
  const sync = tCpu > 0 ? (engine === "pascal" ? 0.08 : 0.22) * Math.min(tCpu, gpuTime) : 0;
  const seconds = Math.max(tCpu, gpuTime) + sync;
  return {
    seconds,
    tokPerSec: P / Math.max(seconds, 1e-9),
    attn: tAttn,
    gemm: Math.max(tGemm, tLoad),
    cpu: tCpu,
    miss: spot.miss,
  };
}

export function fmtTok(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n >= 100) return Math.round(n).toLocaleString("ru-RU");
  if (n >= 10) return n.toFixed(1);
  return n.toFixed(2);
}

export function fmtX(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "—";
  const d = n >= 10 ? 1 : 2;
  return `${n.toFixed(d)}×`;
}

export function fmtMs(seconds: number): string {
  if (!Number.isFinite(seconds)) return "—";
  const ms = seconds * 1000;
  if (ms >= 100) return `${ms.toFixed(0)} мс`;
  if (ms >= 10) return `${ms.toFixed(1)} мс`;
  return `${ms.toFixed(2)} мс`;
}
