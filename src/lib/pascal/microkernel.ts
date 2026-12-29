/** Real dp4a attention vs FP32, small enough to run in the browser. */

export type MicroReport = {
  seq: number;
  dim: number;
  qHeads: number;
  kvHeads: number;
  fp32Ms: number;
  dp4aMs: number;
  maxAbs: number;
  rms: number;
  bytesFp32: number;
  bytesDp4a: number;
  checksum: number;
};

function mulberry(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function quantize(row: Float32Array): { q: Int8Array; scale: number } {
  let peak = 0;
  for (let i = 0; i < row.length; i++) peak = Math.max(peak, Math.abs(row[i]));
  const scale = peak > 0 ? peak / 127 : 1;
  const q = new Int8Array(row.length);
  for (let i = 0; i < row.length; i++) {
    const r = Math.round(row[i] / scale);
    q[i] = r < -127 ? -127 : r > 127 ? 127 : r;
  }
  return { q, scale };
}

function attnFp32(
  q: Float32Array,
  k: Float32Array,
  v: Float32Array,
  seq: number,
  dim: number,
  out: Float32Array,
): void {
  const scores = new Float32Array(seq);
  let max = -Infinity;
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

function attnDp4a(
  q: Int8Array,
  qScale: number,
  k: Int8Array,
  kScale: Float32Array,
  v: Int8Array,
  vScale: Float32Array,
  seq: number,
  dim: number,
  out: Float32Array,
): void {
  const scores = new Float32Array(seq);
  let max = -Infinity;
  for (let t = 0; t < seq; t++) {
    let acc = 0;
    const off = t * dim;
    for (let d = 0; d < dim; d += 4) {
      acc +=
        q[d] * k[off + d] +
        q[d + 1] * k[off + d + 1] +
        q[d + 2] * k[off + d + 2] +
        q[d + 3] * k[off + d + 3];
    }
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

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)] ?? 0;
}

export function runMicro(): MicroReport {
  const seq = 1536;
  const dim = 128;
  const kvHeads = 4;
  const group = 4;
  const qHeads = kvHeads * group;
  const rand = mulberry(0x1060);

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

  const qFp = new Float32Array(qHeads * dim);
  for (let i = 0; i < qFp.length; i++) qFp[i] = rand() * 2 - 1;
  const qPack = Array.from({ length: qHeads }, (_, h) => quantize(qFp.subarray(h * dim, (h + 1) * dim)));

  const outA = new Float32Array(dim);
  const outB = new Float32Array(dim);
  let maxAbs = 0;
  let sq = 0;
  let n = 0;
  let checksum = 0;

  const timeFp: number[] = [];
  const timeDp: number[] = [];

  for (let rep = 0; rep < 3; rep++) {
    const t0 = performance.now();
    for (let h = 0; h < qHeads; h++) {
      const kv = Math.floor(h / group);
      attnFp32(
        qFp.subarray(h * dim, (h + 1) * dim),
        kFp.subarray(kv * seq * dim, (kv + 1) * seq * dim),
        vFp.subarray(kv * seq * dim, (kv + 1) * seq * dim),
        seq,
        dim,
        outA,
      );
    }
    timeFp.push(performance.now() - t0);

    const t1 = performance.now();
    for (let h = 0; h < qHeads; h++) {
      const kv = Math.floor(h / group);
      attnDp4a(
        qPack[h].q,
        qPack[h].scale,
        kQ[kv],
        kScales[kv],
        vQ[kv],
        vScales[kv],
        seq,
        dim,
        outB,
      );
      if (rep === 2) {
        for (let d = 0; d < dim; d++) checksum += outB[d];
      }
    }
    timeDp.push(performance.now() - t1);
  }

  for (let h = 0; h < qHeads; h++) {
    const kv = Math.floor(h / group);
    attnFp32(
      qFp.subarray(h * dim, (h + 1) * dim),
      kFp.subarray(kv * seq * dim, (kv + 1) * seq * dim),
      vFp.subarray(kv * seq * dim, (kv + 1) * seq * dim),
      seq,
      dim,
      outA,
    );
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
    checksum,
  };
}
