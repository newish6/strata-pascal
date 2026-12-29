const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/decode-chart-BBOlqe9P.js","assets/index-Br0GKsW7.js"])))=>i.map(i=>d[i]);
import{a as e,n as t,o as n,r,t as i}from"./index-Br0GKsW7.js";var a=n(r(),1),o=[{id:`1060`,name:`GTX 1060 6GB`,arch:`pascal`,sms:10,fp32:4.4,mem:192,vram:6,l2:1536,smem:48,pcie:11,note:`GP106 · sm_61 · 10 SM · fp16×2 = 1/64 FP32`},{id:`1050ti`,name:`GTX 1050 Ti 4GB`,arch:`pascal`,sms:6,fp32:2.1,mem:112,vram:4,l2:1024,smem:48,pcie:11,note:`GP107 · sm_61 · узкая шина`},{id:`1070`,name:`GTX 1070 8GB`,arch:`pascal`,sms:15,fp32:6.5,mem:256,vram:8,l2:2048,smem:48,pcie:12,note:`GP104 · sm_61`},{id:`1080`,name:`GTX 1080 8GB`,arch:`pascal`,sms:20,fp32:8.9,mem:320,vram:8,l2:2048,smem:48,pcie:12,note:`GP104 · sm_61`},{id:`1080ti`,name:`GTX 1080 Ti 11GB`,arch:`pascal`,sms:28,fp32:11.3,mem:484,vram:11,l2:2816,smem:48,pcie:12,note:`GP102 · sm_61`},{id:`p40`,name:`Tesla P40 24GB`,arch:`pascal`,sms:30,fp32:11.8,mem:346,vram:24,l2:3072,smem:48,pcie:12,note:`GP102 · карта из публичных замеров RustingStrata`},{id:`970`,name:`GTX 970 4GB`,arch:`maxwell`,sms:13,fp32:3.9,mem:224,vram:3.5,l2:1792,smem:48,pcie:10,note:`GM204 · sm_52 · нет __dp4a`},{id:`1660s`,name:`GTX 1660 SUPER 6GB`,arch:`turing`,sms:22,fp32:5,mem:336,vram:6,l2:1536,smem:64,pcie:12,note:`TU116 · без тензорных ядер · fp16×2 честный`}],s=[{id:`hybrid`,name:`MoE 35B-A3B, длинный KV`,blurb:`Гибрид класса Qwen3.6: 24 слоя полного внимания, эксперты живут в кэше, пока KV их не вытеснит. На 6 ГБ это и есть стена 131k.`,layers:48,fullLayers:24,attn:`hybrid`,qHeads:16,kvHeads:4,headDim:128,expertActive:.72,hotSet:2.6,denseQ4:.48,window:0,topk:0},{id:`qsa`,name:`MoE, sparse QSA`,blurb:`Полные слои читают окно и top-k, а не весь кэш. Decode почти плоский по длине; prefill упирается в экспертов и gather.`,layers:48,fullLayers:16,attn:`qsa`,qHeads:16,kvHeads:2,headDim:256,expertActive:.9,hotSet:3.2,denseQ4:.55,window:512,topk:64},{id:`dense4`,name:`Плотный 4B`,blurb:`Все слои плотные, экспертов нет. На P40 RustingStrata публиковал ~34 tok/s decode на коротком контексте.`,layers:36,fullLayers:36,attn:`dense`,qHeads:32,kvHeads:8,headDim:128,expertActive:0,hotSet:0,denseQ4:2.4,window:0,topk:0},{id:`dense7`,name:`Плотный 7B Q4`,blurb:`Классический плотный decode. На 131k шаг — это чтение KV. Если кэш не влез, остаток едет по PCIe.`,layers:32,fullLayers:32,attn:`dense`,qHeads:32,kvHeads:8,headDim:128,expertActive:0,hotSet:0,denseQ4:4.1,window:0,topk:0}],c={f16:2,q8:1.0625,q4:.5625,t3:50/128},l={f16:`FP16`,q8:`Q8`,q4:`Q4`,t3:`T3 · 50 Б / 128`},u=1e9,d=[1024,2048,4096,8192,16384,32768,65536,98304,131072];function f(e){return e.fp32*1e12/2}function p(e){return f(e)*4}function m(e){return e.arch!==`maxwell`}function h(e,t){return e===`pascal`&&t.packKv&&t.kv!==`t3`?`t3`:t.kv}function g(e,t){return e.attn===`qsa`?Math.min(t,Math.max(1,e.window+e.topk)):t}function _(e,t,n){return 2*e.kvHeads*e.headDim*c[t]*e.fullLayers*n/u}function v(e){return e.vram*.9}function y(e,t,n,r){let i=Math.max(0,v(e)-r),a=Math.min(t.denseQ4,i);i-=a;let o=Math.min(n,i);i-=o;let s=i,c=n<=0?0:1-o/n,l=t.hotSet;return{dense:a,kvOn:o,cache:s,spill:c,miss:t.expertActive<=0||l<=0?0:1-Math.min(1,s/l),used:r+a+o}}function b(e,t,n){let{card:r,profile:i,cpuBw:a}=t,o=h(e,t),s=g(i,n),l=_(i,o,n),d=y(r,i,l,e===`pascal`?.05:.16),v=c[o],b=2*i.kvHeads*i.headDim*v*s*i.fullLayers,x=b*d.spill,S=b-x,C=2*i.qHeads*i.headDim*s*i.fullLayers,w=e===`pascal`&&m(r)&&o!==`f16`,T=s>=1024,E=e===`pascal`&&T?Math.min(24,Math.max(1,Math.ceil(r.sms*4/Math.max(1,i.kvHeads)))):1,D=e===`pascal`?Math.max(i.kvHeads,i.qHeads):i.kvHeads,O=Math.min(1,(T&&e===`pascal`?i.kvHeads*E:D)/r.sms),k=e===`pascal`?(w?.42:.48)*Math.max(O,.4):(s>2048?.56:s>256?.4:.26)*O,A=w?p(r):f(r),j=C/Math.max(1,A*k),M=e===`pascal`?.64:.32,N=S/(r.mem*u*M),P=x/(r.pcie*u*.6),F=Math.max(j,N)+P,I=e===`pascal`?.68:.38,L=i.expertActive*(1-d.miss),R=i.expertActive*d.miss,z=Math.max(0,i.denseQ4-d.dense),B=(i.denseQ4-z+L)*u/(r.mem*u*I)+z*u/(r.pcie*u*.55),V=a>0?R*u/(a*u*(e===`pascal`?.62:.34)):0,H=e===`pascal`?i.layers*15e-7:i.layers*7*5e-6,U=F+B+H,ee=V>0?(e===`pascal`?.05:.18)*Math.min(V,U):0,W=Math.max(V,U)+ee;return{seconds:W,tokPerSec:W>0?1/W:0,parts:{attn:F,weights:B,cpu:V,launch:H,spill:P},spill:d.spill,kvGB:l,cacheGB:d.cache,miss:d.miss,occ:O,seqEff:s,dp4a:w,usedGB:d.used}}function x(e){let t=(1-.66**4)/.33999999999999997,n=e.parts.cpu*2.6500000000000004*.88,r=e.parts.attn*1.12,i=e.parts.weights*(.55+.45*4**.7),a=e.parts.launch*1.25,o=r+i+a,s=n>0?.06*Math.min(n,o):0,c=(Math.max(n,o)+s)/t;return c>=e.seconds*.98?null:{seconds:c,accepted:t,tokPerSec:1/c}}function S(e,t){let{card:n,profile:r,cpuBw:i,prompt:a}=t,o=h(e,t),s=Math.max(1,a),c=r.attn===`qsa`?Math.min(s,r.window+r.topk):s,l=r.attn===`qsa`?2*r.qHeads*r.headDim*s*c*r.fullLayers:r.qHeads*r.headDim*s*c*r.fullLayers,d=e===`pascal`&&m(n)&&o!==`f16`?p(n):f(n),g=e===`pascal`?r.headDim<=128?1:.84:r.headDim>=256?.68:.8,v=n.l2<1800?.9:1,b=(e===`pascal`?.38:.24)*g*v,x=l/Math.max(1,d*b),S=(r.denseQ4+r.expertActive)/.5*u,C=m(n)?p(n):f(n),w=e===`pascal`?.46:m(n)?.3:.18,T=S*s/Math.max(1,C*w),E=y(n,r,_(r,o,s),e===`pascal`?.12:Math.min(1.35,.28+s/2e4)),D=e===`pascal`?2048:384,O=Math.ceil(s/D),k=r.hotSet>0?Math.min(r.hotSet,r.expertActive*Math.min(s,D)):0,A=k*E.miss*O,j=k*(1-E.miss)*O+r.denseQ4*O,M=e===`pascal`?.55:.3,N=i>0?A*u/(i*u*M):0,P=j*u/(n.mem*u*(e===`pascal`?.58:.36)),F=x+Math.max(T,P),I=N>0?(e===`pascal`?.08:.22)*Math.min(N,F):0,L=Math.max(N,F)+I;return{seconds:L,tokPerSec:s/Math.max(L,1e-9),attn:x,gemm:Math.max(T,P),cpu:N,miss:E.miss}}function C(e){return!Number.isFinite(e)||e<=0?`—`:e>=100?Math.round(e).toLocaleString(`ru-RU`):e>=10?e.toFixed(1):e.toFixed(2)}function w(e){if(!Number.isFinite(e)||e<=0)return`—`;let t=e>=10?1:2;return`${e.toFixed(t)}×`}function T(e){if(!Number.isFinite(e))return`—`;let t=e*1e3;return t>=100?`${t.toFixed(0)} мс`:t>=10?`${t.toFixed(1)} мс`:`${t.toFixed(2)} мс`}var E=`// pascalstrata/flash_decode_dp4a.cu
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
`,D=`// pascalstrata/src/schedule.rs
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
`;function O(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function k(e){let t=0;for(let n=0;n<e.length;n++)t=Math.max(t,Math.abs(e[n]));let n=t>0?t/127:1,r=new Int8Array(e.length);for(let t=0;t<e.length;t++){let i=Math.round(e[t]/n);r[t]=i<-127?-127:i>127?127:i}return{q:r,scale:n}}function A(e,t,n,r,i,a){let o=new Float32Array(r),s=-1/0;for(let n=0;n<r;n++){let r=0,a=n*i;for(let n=0;n<i;n++)r+=e[n]*t[a+n];o[n]=r,r>s&&(s=r)}let c=0;for(let e=0;e<r;e++){let t=Math.exp(o[e]-s);o[e]=t,c+=t}let l=1/c;a.fill(0);for(let e=0;e<r;e++){let t=o[e]*l,r=e*i;for(let e=0;e<i;e++)a[e]+=t*n[r+e]}}function j(e,t,n,r,i,a,o,s,c){let l=new Float32Array(o),u=-1/0;for(let i=0;i<o;i++){let a=0,o=i*s;for(let t=0;t<s;t+=4)a+=e[t]*n[o+t]+e[t+1]*n[o+t+1]+e[t+2]*n[o+t+2]+e[t+3]*n[o+t+3];let c=a*t*r[i];l[i]=c,c>u&&(u=c)}let d=0;for(let e=0;e<o;e++){let t=Math.exp(l[e]-u);l[e]=t,d+=t}let f=1/d;c.fill(0);for(let e=0;e<o;e++){let t=l[e]*f*a[e],n=e*s;for(let e=0;e<s;e++)c[e]+=t*i[n+e]}}function M(e){let t=[...e].sort((e,t)=>e-t);return t[Math.floor(t.length/2)]??0}function N(){let e=1536,t=O(4192),n=new Float32Array(4*e*128),r=new Float32Array(4*e*128);for(let e=0;e<n.length;e++)n[e]=t()*2-1,r[e]=t()*2-1;let i=Array.from({length:4},()=>new Int8Array(e*128)),a=Array.from({length:4},()=>new Int8Array(e*128)),o=i.map(()=>new Float32Array(e)),s=a.map(()=>new Float32Array(e));for(let t=0;t<4;t++){let c=t*e*128;for(let l=0;l<e;l++){let e=n.subarray(c+l*128,c+(l+1)*128),u=r.subarray(c+l*128,c+(l+1)*128),d=k(e),f=k(u);i[t].set(d.q,l*128),a[t].set(f.q,l*128),o[t][l]=d.scale,s[t][l]=f.scale}}let c=new Float32Array(2048);for(let e=0;e<c.length;e++)c[e]=t()*2-1;let l=Array.from({length:16},(e,t)=>k(c.subarray(t*128,(t+1)*128))),u=new Float32Array(128),d=new Float32Array(128),f=0,p=0,m=0,h=0,g=[],_=[];for(let t=0;t<3;t++){let f=performance.now();for(let t=0;t<16;t++){let i=Math.floor(t/4);A(c.subarray(t*128,(t+1)*128),n.subarray(i*e*128,(i+1)*e*128),r.subarray(i*e*128,(i+1)*e*128),e,128,u)}g.push(performance.now()-f);let p=performance.now();for(let n=0;n<16;n++){let r=Math.floor(n/4);if(j(l[n].q,l[n].scale,i[r],o[r],a[r],s[r],e,128,d),t===2)for(let e=0;e<128;e++)h+=d[e]}_.push(performance.now()-p)}for(let t=0;t<16;t++){let h=Math.floor(t/4);A(c.subarray(t*128,(t+1)*128),n.subarray(h*e*128,(h+1)*e*128),r.subarray(h*e*128,(h+1)*e*128),e,128,u),j(l[t].q,l[t].scale,i[h],o[h],a[h],s[h],e,128,d);for(let e=0;e<128;e++){let t=Math.abs(u[e]-d[e]);t>f&&(f=t),p+=t*t,m++}}return{seq:e,dim:128,qHeads:16,kvHeads:4,fp32Ms:M(g),dp4aMs:M(_),maxAbs:f,rms:Math.sqrt(p/Math.max(1,m)),bytesFp32:25165824,bytesDp4a:1572864,checksum:h}}var P=t(),F=[`q4`,`q8`,`t3`,`f16`];function I(e){return e>=131072?`131k`:e>=1024?`${Math.round(e/1024)}k`:String(e)}function L(e){return`${e.toFixed(e>=10?1:2)} ГБ`}function R(){let[e,t]=(0,a.useState)(`1060`),[n,r]=(0,a.useState)(`hybrid`),[c,u]=(0,a.useState)(`q4`),[f,p]=(0,a.useState)(38),[g,_]=(0,a.useState)(131072),[v,y]=(0,a.useState)(16384),[O,k]=(0,a.useState)(!0),[A,j]=(0,a.useState)(!0),[M,R]=(0,a.useState)(null),[G,K]=(0,a.useState)(`cu`),[te,ne]=(0,a.useState)(!1),[q,re]=(0,a.useState)(null),[ie,ae]=(0,a.useState)(!1),J=o.find(t=>t.id===e)??o[0],Y=s.find(e=>e.id===n)??s[0],X={card:J,profile:Y,kv:c,packKv:O,cpuBw:f,ctx:g,prompt:v},Z=b(`strata`,X,g),Q=b(`pascal`,X,g),$=x(Q),oe=A&&$?$.tokPerSec:Q.tokPerSec,se=S(`strata`,X),ce=S(`pascal`,X),le=oe/Math.max(1e-9,Z.tokPerSec),ue=ce.tokPerSec/Math.max(1e-9,se.tokPerSec),de=h(`pascal`,X);(0,a.useEffect)(()=>{let e=!1;return i(()=>import(`./decode-chart-BBOlqe9P.js`).then(t=>{e||R(()=>t.DecodeChart)}),__vite__mapDeps([0,1])),()=>{e=!0}},[]);let fe=(0,a.useMemo)(()=>{let t=o.find(t=>t.id===e)??o[0],r=s.find(e=>e.id===n)??s[0];return d.map(e=>{let n={card:t,profile:r,kv:c,packKv:O,cpuBw:f,ctx:e,prompt:v},i=b(`strata`,n,e),a=b(`pascal`,n,e),o=x(a);return{label:I(e),strata:i.tokPerSec,pascal:a.tokPerSec,mtp:o?.tokPerSec??null}})},[e,n,c,O,f,v]),pe=Math.max(Z.seconds,Q.seconds),me=G===`cu`?E:D,he=J.id===`1060`&&Y.id===`hybrid`&&c===`q4`&&g>=98304;function ge(){navigator.clipboard.writeText(me).then(()=>{ne(!0),window.setTimeout(()=>ne(!1),1200)})}function _e(){ae(!0),window.setTimeout(()=>{re(N()),ae(!1)},30)}return(0,P.jsx)(`main`,{className:`min-h-screen bg-bg text-fg`,children:(0,P.jsxs)(`div`,{className:`mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 md:px-6 md:py-8`,children:[(0,P.jsxs)(`header`,{className:`flex flex-col gap-3 border-b border-line pb-6`,children:[(0,P.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-3`,children:[(0,P.jsxs)(`h1`,{className:`text-balance font-mono text-2xl tracking-tight md:text-3xl`,children:[`Pascal`,(0,P.jsx)(`span`,{className:`text-brass`,children:`Strata`})]}),(0,P.jsx)(`p`,{className:`font-mono text-xs text-muted`,children:`sm_61 · без тензорных ядер · dp4a`})]}),(0,P.jsxs)(`p`,{className:`max-w-3xl text-pretty text-sm leading-relaxed text-muted md:text-base`,children:[`Расписание prefill и decode для Pascal и соседних старых карт. На GTX 1060 6GB RustingStrata упирается в FP32 attention: у потребительского Pascal`,` `,(0,P.jsx)(`span`,{className:`text-fg`,children:`f16×2 в 64 раза медленнее FP32`}),`, а длинный шаг будит не все SM. Цифры ниже — крыша по шине и ALU, не прогон вашей карты.`]})]}),(0,P.jsxs)(`div`,{className:`grid items-start gap-6 lg:grid-cols-[18rem_1fr]`,children:[(0,P.jsxs)(`section`,{className:`flex flex-col gap-4 border border-line bg-surface p-4`,children:[(0,P.jsxs)(z,{label:`Карта`,children:[(0,P.jsx)(`select`,{className:`w-full border border-line bg-bg px-3 py-2 text-sm`,value:e,onChange:e=>t(e.target.value),children:o.map(e=>(0,P.jsx)(`option`,{value:e.id,children:e.name},e.id))}),(0,P.jsx)(`p`,{className:`text-xs leading-relaxed text-muted`,children:J.note})]}),(0,P.jsxs)(z,{label:`Профиль модели`,children:[(0,P.jsx)(`select`,{className:`w-full border border-line bg-bg px-3 py-2 text-sm`,value:n,onChange:e=>r(e.target.value),children:s.map(e=>(0,P.jsx)(`option`,{value:e.id,children:e.name},e.id))}),(0,P.jsx)(`p`,{className:`text-xs leading-relaxed text-muted`,children:Y.blurb})]}),(0,P.jsx)(z,{label:`KV у RustingStrata`,children:(0,P.jsx)(`div`,{className:`grid grid-cols-4 gap-1`,children:F.map(e=>(0,P.jsx)(`button`,{type:`button`,"aria-pressed":c===e,onClick:()=>u(e),className:c===e?`border border-brass bg-bg px-1 py-2 font-mono text-xs text-brass`:`border border-line bg-bg px-1 py-2 font-mono text-xs text-muted`,children:e.toUpperCase()},e))})}),(0,P.jsx)(B,{label:`Контекст decode`,value:g,min:1024,max:131072,step:1024,display:I(g),onChange:_}),(0,P.jsx)(B,{label:`Длина prefill`,value:v,min:512,max:131072,step:512,display:I(v),onChange:y}),(0,P.jsx)(B,{label:`Память CPU`,value:f,min:16,max:80,step:1,display:`${f} ГБ/с`,onChange:p}),(0,P.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,P.jsx)(V,{on:O,title:`T3 KV в PascalStrata`,text:`50 байт на 128 значений. Кэш остаётся на карте, эксперты не вытесняются.`,set:k}),(0,P.jsx)(V,{on:A,title:`MTP, 4 черновика`,text:`Проверка батчем: KV читается один раз. Принятие ~2.4 токена на шаг при p=0.66.`,set:j})]})]}),(0,P.jsxs)(`section`,{className:`flex min-w-0 flex-col gap-5`,children:[he?(0,P.jsxs)(`p`,{className:`border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted`,children:[`Этот режим — ваш: 1060, Q4, 131k, гибридный MoE. Базовый decode выходит`,` `,(0,P.jsxs)(`span`,{className:`font-mono text-fg`,children:[C(Z.tokPerSec),` tok/s`]}),`, рядом с замером ~20.`]}):(0,P.jsx)(`p`,{className:`border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted`,children:`Крыша пересчитана под выбранную карту. Замер ~20 tok/s относится к 1060 / Q4 / 131k, не к этой точке.`}),(0,P.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-3`,children:[(0,P.jsx)(H,{kicker:`RustingStrata`,value:C(Z.tokPerSec),unit:`tok/s decode`,detail:T(Z.seconds),tone:`rust`}),(0,P.jsx)(H,{kicker:`PascalStrata`,value:C(Q.tokPerSec),unit:`tok/s без MTP`,detail:`${w(Q.tokPerSec/Z.tokPerSec)} к шагу Strata`,tone:`brass`}),(0,P.jsx)(H,{kicker:A?`PascalStrata + MTP`:`MTP выключен`,value:C(oe),unit:`tok/s decode`,detail:A&&$?`${w(le)} · ${$.accepted.toFixed(2)} токена / шаг`:$?`включите, чтобы увидеть проверку черновика`:`на этом шаге MTP не быстрее ядра`,tone:`brass`})]}),(0,P.jsxs)(`div`,{className:`grid gap-3 border border-line bg-surface p-4 sm:grid-cols-2`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`p`,{className:`font-mono text-xs text-muted`,children:[`Prefill `,I(v)]}),(0,P.jsxs)(`p`,{className:`mt-1 font-mono text-2xl tabular-nums text-rust`,children:[C(se.tokPerSec),(0,P.jsx)(`span`,{className:`ml-2 text-sm text-brass`,children:C(ce.tokPerSec)})]}),(0,P.jsxs)(`p`,{className:`mt-1 text-xs text-muted`,children:[`Strata → PascalStrata, `,w(ue),`. Короткий промпт уже близок к шине: Strata и так делает dp4a GEMM. Длинный prefill упирается в FP32 attention.`]})]}),(0,P.jsxs)(`div`,{className:`flex flex-col justify-end gap-2`,children:[(0,P.jsx)(U,{label:`Strata`,seconds:Z.seconds,parts:Z.parts,max:pe}),(0,P.jsx)(U,{label:`Pascal`,seconds:Q.seconds,parts:Q.parts,max:pe}),(0,P.jsxs)(`p`,{className:`font-mono text-xs text-muted`,children:[(0,P.jsx)(`span`,{className:`text-brass`,children:`внимание`}),` · `,(0,P.jsx)(`span`,{className:`text-fg`,children:`веса`}),` · `,(0,P.jsx)(`span`,{className:`text-rust`,children:`CPU эксперты`}),` · `,`запуски`]})]})]}),(0,P.jsxs)(`div`,{className:`grid gap-3 md:grid-cols-2`,children:[(0,P.jsxs)(`article`,{className:`border border-line bg-surface p-4`,children:[(0,P.jsxs)(`h2`,{className:`font-mono text-xs text-muted`,children:[`VRAM `,J.vram,` ГБ`]}),(0,P.jsxs)(`dl`,{className:`mt-3 grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums`,children:[(0,P.jsx)(`dt`,{className:`text-muted`,children:`KV Strata`}),(0,P.jsx)(`dd`,{className:`text-right`,children:L(Z.kvGB)}),(0,P.jsxs)(`dt`,{className:`text-muted`,children:[`KV Pascal `,l[de]]}),(0,P.jsx)(`dd`,{className:`text-right text-brass`,children:L(Q.kvGB)}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`Кэш экспертов`}),(0,P.jsxs)(`dd`,{className:`text-right`,children:[L(Z.cacheGB),` → `,L(Q.cacheGB)]}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`Промах экспертов`}),(0,P.jsxs)(`dd`,{className:`text-right`,children:[Math.round(Z.miss*100),`% → `,Math.round(Q.miss*100),`%`]}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`KV по PCIe`}),(0,P.jsxs)(`dd`,{className:`text-right`,children:[Math.round(Z.spill*100),`% → `,Math.round(Q.spill*100),`%`]})]}),Z.spill>.05?(0,P.jsxs)(`p`,{className:`mt-3 text-xs leading-relaxed text-rust`,children:[`Часть KV не влезла. Каждый токен дочитывает её по PCIe (~`,J.pcie,` ГБ/с), не по шине карты (`,J.mem,` ГБ/с).`]}):null]}),(0,P.jsxs)(`article`,{className:`border border-line bg-surface p-4`,children:[(0,P.jsxs)(`h2`,{className:`font-mono text-xs text-muted`,children:[`SM заняты · `,J.sms,` шт · внимание decode`]}),(0,P.jsxs)(`p`,{className:`mt-2 text-xs text-muted`,children:[`Strata: один блок на KV-голову (`,Y.kvHeads,`). PascalStrata режет последовательность, пока не встанут все SM`,Q.dp4a?`, и считает QK через dp4a`:``,`.`,m(J)?``:` На Maxwell dp4a нет — остаётся FP32.`]}),(0,P.jsxs)(`div`,{className:`mt-3 flex flex-col gap-3`,children:[(0,P.jsx)(ee,{label:`Strata`,sms:J.sms,occ:Z.occ,tone:`rust`}),(0,P.jsx)(ee,{label:`Pascal`,sms:J.sms,occ:Q.occ,tone:`brass`})]}),(0,P.jsxs)(`p`,{className:`mt-3 font-mono text-xs text-muted`,children:[`эффективный контекст внимания `,I(Z.seqEff),Y.attn===`qsa`?` (окно + top-k, не весь кэш)`:``]})]})]}),(0,P.jsxs)(`article`,{className:`border border-line bg-surface p-4`,children:[(0,P.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-baseline justify-between gap-2`,children:[(0,P.jsx)(`h2`,{className:`font-mono text-xs text-muted`,children:`Decode tok/s от длины контекста`}),(0,P.jsxs)(`p`,{className:`font-mono text-xs text-muted`,children:[(0,P.jsx)(`span`,{className:`text-rust`,children:`Strata`}),`  `,(0,P.jsx)(`span`,{className:`text-brass`,children:`Pascal`}),A?`  MTP`:``]})]}),M?(0,P.jsx)(M,{rows:fe,showMtp:A}):(0,P.jsx)(`div`,{className:`h-64 bg-bg`})]})]})]}),(0,P.jsxs)(`section`,{className:`grid gap-3 md:grid-cols-2`,children:[(0,P.jsx)(W,{title:`Attention на dp4a, не на fp16`,body:`Документация RustingStrata прямо пишет: на sm_61 prefill attention идёт в FP32, потому что f16×2 мёртв, а dp4a используется в GEMM весов. PascalStrata квантует Q и K в int8 с масштабом на голову и собирает скаляр через __dp4a. Softmax остаётся FP32. На Maxwell этого пути нет.`}),(0,P.jsx)(W,{title:`Flash-decode на все SM`,body:`У GQA четыре KV-головы и десять SM на 1060 — шесть процессоров спят, пока один блок везёт всю длину. Ядро запускает несколько сплитов на голову, каждый варп держит свои 4 канала из 128 и отдаёт частичный softmax. Сведение — второй маленький запуск.`}),(0,P.jsx)(W,{title:`T3 не ради красоты, а ради экспертов`,body:`На 6 ГБ при 131k Q8-кэш съедает слоты горячих экспертов, и MoE падает в RAM. T3 (50 байт на 128 значений) оставляет кэш на карте. Prefill при этом не занимает гигабайт scratch: на маленькой карте выгоднее короткий чанк и живые эксперты, чем длинный чанк и CPU.`}),(0,P.jsx)(W,{title:`MTP, когда шаг уже на GPU`,body:`Черновик из 4 токенов проверяется одним проходом: K и V читаются один раз на пачку, а не четыре. Если шаг всё ещё сидит на CPU-экспертах, принятие не окупается — планировщик это показывает и MTP не рисует как выигрыш.`})]}),(0,P.jsxs)(`section`,{className:`grid gap-4 border border-line bg-surface p-4 lg:grid-cols-[1fr_1.2fr]`,children:[(0,P.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,P.jsx)(`h2`,{className:`font-mono text-sm`,children:`Микроядро dp4a`}),(0,P.jsxs)(`p`,{className:`text-sm leading-relaxed text-muted`,children:[`Настоящий проход внимания: FP32 против int8 dot-4, `,q?q.qHeads:16,` голов,`,` `,`dim `,q?q.dim:128,`, длина `,q?q.seq:1536,`. Это браузер, не 1060. Смысл прогона — ошибка квантования и сколько байт KV двигается на группу голов.`]}),(0,P.jsx)(`button`,{type:`button`,onClick:_e,disabled:ie,className:`w-fit border border-brass bg-bg px-4 py-2 text-sm text-brass disabled:opacity-50`,children:ie?`Считает…`:`Прогнать ядро`}),q?(0,P.jsxs)(`dl`,{className:`grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums`,children:[(0,P.jsx)(`dt`,{className:`text-muted`,children:`max |Δ| выхода`}),(0,P.jsx)(`dd`,{className:`text-right`,children:q.maxAbs.toExponential(2)}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`RMS ошибки`}),(0,P.jsx)(`dd`,{className:`text-right`,children:q.rms.toExponential(2)}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`Байт KV, FP32 путь`}),(0,P.jsxs)(`dd`,{className:`text-right`,children:[(q.bytesFp32/1024).toFixed(0),` КБ`]}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`Байт KV, dp4a`}),(0,P.jsxs)(`dd`,{className:`text-right text-brass`,children:[(q.bytesDp4a/1024).toFixed(0),` КБ`]}),(0,P.jsx)(`dt`,{className:`text-muted`,children:`Время в браузере`}),(0,P.jsxs)(`dd`,{className:`text-right`,children:[q.fp32Ms.toFixed(0),` / `,q.dp4aMs.toFixed(0),` мс`]})]}):null]}),(0,P.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-2`,children:[(0,P.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,P.jsx)(`button`,{type:`button`,"aria-pressed":G===`cu`,onClick:()=>K(`cu`),className:G===`cu`?`border border-brass px-3 py-2 font-mono text-xs text-brass`:`border border-line px-3 py-2 font-mono text-xs text-muted`,children:`flash_decode_dp4a.cu`}),(0,P.jsx)(`button`,{type:`button`,"aria-pressed":G===`rs`,onClick:()=>K(`rs`),className:G===`rs`?`border border-brass px-3 py-2 font-mono text-xs text-brass`:`border border-line px-3 py-2 font-mono text-xs text-muted`,children:`schedule.rs`}),(0,P.jsx)(`button`,{type:`button`,onClick:ge,className:`ml-auto border border-line px-3 py-2 font-mono text-xs text-muted`,children:te?`Скопировано`:`Копировать`})]}),(0,P.jsx)(`pre`,{className:`max-h-96 overflow-auto border border-line bg-bg p-3 font-mono text-xs leading-relaxed text-fg`,children:me})]})]}),(0,P.jsx)(`footer`,{className:`border-t border-line pt-4 text-xs leading-relaxed text-muted`,children:`Крыша не обещает бит-в-бит GGUF и не заменяет прогон. Она фиксирует, куда на sm_61 девается шаг: FP32 attention, недогруз SM, вытеснение экспертов, PCIe, если KV не влез. P40 в списке карт — ориентир из публичных замеров RustingStrata, не калибровка этой модели.`})]})})}function z({label:e,children:t}){return(0,P.jsxs)(`label`,{className:`flex flex-col gap-1.5 text-sm`,children:[(0,P.jsx)(`span`,{className:`font-mono text-xs text-muted`,children:e}),t]})}function B({label:e,value:t,min:n,max:r,step:i,display:a,onChange:o}){return(0,P.jsxs)(`label`,{className:`flex flex-col gap-1.5`,children:[(0,P.jsxs)(`span`,{className:`flex items-baseline justify-between gap-2 font-mono text-xs text-muted`,children:[e,(0,P.jsx)(`span`,{className:`tabular-nums text-fg`,children:a})]}),(0,P.jsx)(`input`,{type:`range`,min:n,max:r,step:i,value:t,onChange:e=>o(Number(e.target.value)),className:`w-full`})]})}function V({on:e,title:t,text:n,set:r}){return(0,P.jsxs)(`button`,{type:`button`,"aria-pressed":e,onClick:()=>r(!e),className:`border border-line bg-bg px-3 py-2 text-left`,children:[(0,P.jsxs)(`span`,{className:`flex items-center justify-between gap-2 font-mono text-xs`,children:[(0,P.jsx)(`span`,{className:e?`text-brass`:`text-muted`,children:t}),(0,P.jsx)(`span`,{className:`text-muted`,children:e?`вкл`:`выкл`})]}),(0,P.jsx)(`span`,{className:`mt-1 block text-xs leading-relaxed text-muted`,children:n})]})}function H({kicker:e,value:t,unit:n,detail:r,tone:i}){return(0,P.jsxs)(`article`,{className:`border border-line bg-surface p-4`,children:[(0,P.jsx)(`p`,{className:`font-mono text-xs text-muted`,children:e}),(0,P.jsx)(`p`,{className:`mt-2 font-mono text-4xl tabular-nums ${i===`brass`?`text-brass`:`text-rust`}`,children:t}),(0,P.jsx)(`p`,{className:`mt-1 font-mono text-xs text-fg`,children:n}),(0,P.jsx)(`p`,{className:`mt-2 text-xs leading-relaxed text-muted`,children:r})]})}function U({label:e,seconds:t,parts:n,max:r}){let i=[{k:`attn`,v:n.attn,cls:`bg-brass`},{k:`weights`,v:n.weights,cls:`bg-fg`},{k:`cpu`,v:n.cpu,cls:`bg-rust`},{k:`launch`,v:n.launch,cls:`bg-muted`}],a=i.reduce((e,t)=>e+t.v,0)||1;return(0,P.jsxs)(`div`,{className:`grid grid-cols-[4.5rem_1fr] items-center gap-2`,children:[(0,P.jsx)(`span`,{className:`font-mono text-xs text-muted`,children:e}),(0,P.jsx)(`div`,{className:`h-3 w-full bg-bg`,children:(0,P.jsx)(`div`,{className:`flex h-3`,style:{width:`${r>0?t/r*100:0}%`},children:i.map(e=>(0,P.jsx)(`div`,{className:e.cls,style:{width:`${e.v/a*100}%`}},e.k))})})]})}function ee({label:e,sms:t,occ:n,tone:r}){let i=Math.round(n*t);return(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`div`,{className:`mb-1 flex justify-between font-mono text-xs text-muted`,children:[(0,P.jsx)(`span`,{children:e}),(0,P.jsxs)(`span`,{className:`tabular-nums`,children:[i,`/`,t]})]}),(0,P.jsx)(`div`,{className:`flex flex-wrap gap-1`,children:Array.from({length:t},(e,t)=>(0,P.jsx)(`span`,{className:`size-3 ${t<i?r===`brass`?`bg-brass`:`bg-rust`:`bg-bg`}`},t))})]})}function W({title:e,body:t}){return(0,P.jsxs)(`article`,{className:`border border-line bg-surface p-4`,children:[(0,P.jsx)(`h2`,{className:`text-balance font-mono text-sm text-brass`,children:e}),(0,P.jsx)(`p`,{className:`mt-2 text-sm leading-relaxed text-pretty text-muted`,children:t})]})}var G=e({component:()=>K});function K(){return(0,P.jsx)(R,{})}export{K as component,C as n,G as t};