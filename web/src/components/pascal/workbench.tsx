import { useEffect, useMemo, useState, type ReactNode } from "react";
import { FLASH_DECODE_CU, SCHEDULE_RS } from "@/lib/pascal/kernel";
import { runMicro, type MicroReport } from "@/lib/pascal/microkernel";
import {
  CARDS,
  CONTEXT_TICKS,
  KV_LABEL,
  PROFILES,
  decodeSchedule,
  fmtMs,
  fmtTok,
  fmtX,
  hasDp4a,
  kvFor,
  mtpDecode,
  prefill,
  type KvKind,
  type PlanInput,
} from "@/lib/pascal/roofline";
import type { ChartRow } from "@/components/pascal/decode-chart";

const KV: KvKind[] = ["q4", "q8", "t3", "f16"];

function kLabel(n: number): string {
  if (n >= 131072) return "131k";
  if (n >= 1024) return `${Math.round(n / 1024)}k`;
  return String(n);
}

function gb(n: number): string {
  return `${n.toFixed(n >= 10 ? 1 : 2)} ГБ`;
}

export function Workbench() {
  const [cardId, setCardId] = useState("1060");
  const [profileId, setProfileId] = useState("hybrid");
  const [kv, setKv] = useState<KvKind>("q4");
  const [cpuBw, setCpuBw] = useState(38);
  const [ctx, setCtx] = useState(131072);
  const [prompt, setPrompt] = useState(16384);
  const [packKv, setPackKv] = useState(true);
  const [mtpOn, setMtpOn] = useState(true);
  const [ChartView, setChartView] = useState<
    ((props: { rows: ChartRow[]; showMtp: boolean }) => ReactNode) | null
  >(null);
  const [src, setSrc] = useState<"cu" | "rs">("cu");
  const [copied, setCopied] = useState(false);
  const [micro, setMicro] = useState<MicroReport | null>(null);
  const [microBusy, setMicroBusy] = useState(false);

  const card = CARDS.find((c) => c.id === cardId) ?? CARDS[0];
  const profile = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];

  const input: PlanInput = { card, profile, kv, packKv, cpuBw, ctx, prompt };
  const strata = decodeSchedule("strata", input, ctx);
  const pascal = decodeSchedule("pascal", input, ctx);
  const mtp = mtpDecode(pascal);
  const live = mtpOn && mtp ? mtp.tokPerSec : pascal.tokPerSec;
  const ppS = prefill("strata", input);
  const ppP = prefill("pascal", input);
  const decodeX = live / Math.max(1e-9, strata.tokPerSec);
  const prefillX = ppP.tokPerSec / Math.max(1e-9, ppS.tokPerSec);
  const pk = kvFor("pascal", input);

  useEffect(() => {
    let dead = false;
    void import("@/components/pascal/decode-chart").then((m) => {
      if (!dead) setChartView(() => m.DecodeChart);
    });
    return () => {
      dead = true;
    };
  }, []);

  const rows: ChartRow[] = useMemo(() => {
    const picked = CARDS.find((c) => c.id === cardId) ?? CARDS[0];
    const shape = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];
    return CONTEXT_TICKS.map((c) => {
      const plan: PlanInput = {
        card: picked,
        profile: shape,
        kv,
        packKv,
        cpuBw,
        ctx: c,
        prompt,
      };
      const s = decodeSchedule("strata", plan, c);
      const p = decodeSchedule("pascal", plan, c);
      const spec = mtpDecode(p);
      return {
        label: kLabel(c),
        strata: s.tokPerSec,
        pascal: p.tokPerSec,
        mtp: spec?.tokPerSec ?? null,
      };
    });
  }, [cardId, profileId, kv, packKv, cpuBw, prompt]);

  const maxStep = Math.max(strata.seconds, pascal.seconds);
  const source = src === "cu" ? FLASH_DECODE_CU : SCHEDULE_RS;
  const nearUser =
    card.id === "1060" && profile.id === "hybrid" && kv === "q4" && ctx >= 98304;

  function copySource() {
    void navigator.clipboard.writeText(source).then(() => {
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

  return (
    <main className="min-h-screen bg-bg text-fg">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 md:px-6 md:py-8">
        <header className="flex flex-col gap-3 border-b border-line pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="text-balance font-mono text-2xl tracking-tight md:text-3xl">
              Pascal<span className="text-brass">Strata</span>
            </h1>
            <p className="font-mono text-xs text-muted">sm_61 · без тензорных ядер · dp4a</p>
          </div>
          <p className="max-w-3xl text-pretty text-sm leading-relaxed text-muted md:text-base">
            Расписание prefill и decode для Pascal и соседних старых карт. На GTX 1060 6GB
            RustingStrata упирается в FP32 attention: у потребительского Pascal{" "}
            <span className="text-fg">f16×2 в 64 раза медленнее FP32</span>, а длинный шаг будит
            не все SM. Цифры ниже — крыша по шине и ALU, не прогон вашей карты.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[18rem_1fr]">
          <section className="flex flex-col gap-4 border border-line bg-surface p-4">
            <Field label="Карта">
              <select
                className="w-full border border-line bg-bg px-3 py-2 text-sm"
                value={cardId}
                onChange={(e) => setCardId(e.target.value)}
              >
                {CARDS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className="text-xs leading-relaxed text-muted">{card.note}</p>
            </Field>

            <Field label="Профиль модели">
              <select
                className="w-full border border-line bg-bg px-3 py-2 text-sm"
                value={profileId}
                onChange={(e) => setProfileId(e.target.value)}
              >
                {PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <p className="text-xs leading-relaxed text-muted">{profile.blurb}</p>
            </Field>

            <Field label="KV у RustingStrata">
              <div className="grid grid-cols-4 gap-1">
                {KV.map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kv === k}
                    onClick={() => setKv(k)}
                    className={
                      kv === k
                        ? "border border-brass bg-bg px-1 py-2 font-mono text-xs text-brass"
                        : "border border-line bg-bg px-1 py-2 font-mono text-xs text-muted"
                    }
                  >
                    {k.toUpperCase()}
                  </button>
                ))}
              </div>
            </Field>

            <Slider
              label="Контекст decode"
              value={ctx}
              min={1024}
              max={131072}
              step={1024}
              display={kLabel(ctx)}
              onChange={setCtx}
            />
            <Slider
              label="Длина prefill"
              value={prompt}
              min={512}
              max={131072}
              step={512}
              display={kLabel(prompt)}
              onChange={setPrompt}
            />
            <Slider
              label="Память CPU"
              value={cpuBw}
              min={16}
              max={80}
              step={1}
              display={`${cpuBw} ГБ/с`}
              onChange={setCpuBw}
            />

            <div className="flex flex-col gap-2">
              <Toggle
                on={packKv}
                title="T3 KV в PascalStrata"
                text="50 байт на 128 значений. Кэш остаётся на карте, эксперты не вытесняются."
                set={setPackKv}
              />
              <Toggle
                on={mtpOn}
                title="MTP, 4 черновика"
                text="Проверка батчем: KV читается один раз. Принятие ~2.4 токена на шаг при p=0.66."
                set={setMtpOn}
              />
            </div>
          </section>

          <section className="flex min-w-0 flex-col gap-5">
            {nearUser ? (
              <p className="border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted">
                Этот режим — ваш: 1060, Q4, 131k, гибридный MoE. Базовый decode выходит{" "}
                <span className="font-mono text-fg">{fmtTok(strata.tokPerSec)} tok/s</span>, рядом с
                замером ~20.
              </p>
            ) : (
              <p className="border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-muted">
                Крыша пересчитана под выбранную карту. Замер ~20 tok/s относится к 1060 / Q4 / 131k,
                не к этой точке.
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              <Stat
                kicker="RustingStrata"
                value={fmtTok(strata.tokPerSec)}
                unit="tok/s decode"
                detail={fmtMs(strata.seconds)}
                tone="rust"
              />
              <Stat
                kicker="PascalStrata"
                value={fmtTok(pascal.tokPerSec)}
                unit="tok/s без MTP"
                detail={`${fmtX(pascal.tokPerSec / strata.tokPerSec)} к шагу Strata`}
                tone="brass"
              />
              <Stat
                kicker={mtpOn ? "PascalStrata + MTP" : "MTP выключен"}
                value={fmtTok(live)}
                unit="tok/s decode"
                detail={
                  mtpOn && mtp
                    ? `${fmtX(decodeX)} · ${mtp.accepted.toFixed(2)} токена / шаг`
                    : mtp
                      ? "включите, чтобы увидеть проверку черновика"
                      : "на этом шаге MTP не быстрее ядра"
                }
                tone="brass"
              />
            </div>

            <div className="grid gap-3 border border-line bg-surface p-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs text-muted">Prefill {kLabel(prompt)}</p>
                <p className="mt-1 font-mono text-2xl tabular-nums text-rust">
                  {fmtTok(ppS.tokPerSec)}
                  <span className="ml-2 text-sm text-brass">{fmtTok(ppP.tokPerSec)}</span>
                </p>
                <p className="mt-1 text-xs text-muted">
                  Strata → PascalStrata, {fmtX(prefillX)}. Короткий промпт уже близок к шине: Strata
                  и так делает dp4a GEMM. Длинный prefill упирается в FP32 attention.
                </p>
              </div>
              <div className="flex flex-col justify-end gap-2">
                <BarRow label="Strata" seconds={strata.seconds} parts={strata.parts} max={maxStep} />
                <BarRow label="Pascal" seconds={pascal.seconds} parts={pascal.parts} max={maxStep} />
                <p className="font-mono text-xs text-muted">
                  <span className="text-brass">внимание</span>
                  {" · "}
                  <span className="text-fg">веса</span>
                  {" · "}
                  <span className="text-rust">CPU эксперты</span>
                  {" · "}запуски
                </p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <article className="border border-line bg-surface p-4">
                <h2 className="font-mono text-xs text-muted">VRAM {card.vram} ГБ</h2>
                <dl className="mt-3 grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums">
                  <dt className="text-muted">KV Strata</dt>
                  <dd className="text-right">{gb(strata.kvGB)}</dd>
                  <dt className="text-muted">KV Pascal {KV_LABEL[pk]}</dt>
                  <dd className="text-right text-brass">{gb(pascal.kvGB)}</dd>
                  <dt className="text-muted">Кэш экспертов</dt>
                  <dd className="text-right">
                    {gb(strata.cacheGB)} → {gb(pascal.cacheGB)}
                  </dd>
                  <dt className="text-muted">Промах экспертов</dt>
                  <dd className="text-right">
                    {Math.round(strata.miss * 100)}% → {Math.round(pascal.miss * 100)}%
                  </dd>
                  <dt className="text-muted">KV по PCIe</dt>
                  <dd className="text-right">
                    {Math.round(strata.spill * 100)}% → {Math.round(pascal.spill * 100)}%
                  </dd>
                </dl>
                {strata.spill > 0.05 ? (
                  <p className="mt-3 text-xs leading-relaxed text-rust">
                    Часть KV не влезла. Каждый токен дочитывает её по PCIe (~{card.pcie} ГБ/с), не по
                    шине карты ({card.mem} ГБ/с).
                  </p>
                ) : null}
              </article>

              <article className="border border-line bg-surface p-4">
                <h2 className="font-mono text-xs text-muted">
                  SM заняты · {card.sms} шт · внимание decode
                </h2>
                <p className="mt-2 text-xs text-muted">
                  Strata: один блок на KV-голову ({profile.kvHeads}). PascalStrata режет
                  последовательность, пока не встанут все SM
                  {pascal.dp4a ? ", и считает QK через dp4a" : ""}.
                  {!hasDp4a(card) ? " На Maxwell dp4a нет — остаётся FP32." : ""}
                </p>
                <div className="mt-3 flex flex-col gap-3">
                  <SmRow label="Strata" sms={card.sms} occ={strata.occ} tone="rust" />
                  <SmRow label="Pascal" sms={card.sms} occ={pascal.occ} tone="brass" />
                </div>
                <p className="mt-3 font-mono text-xs text-muted">
                  эффективный контекст внимания {kLabel(strata.seqEff)}
                  {profile.attn === "qsa" ? " (окно + top-k, не весь кэш)" : ""}
                </p>
              </article>
            </div>

            <article className="border border-line bg-surface p-4">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-mono text-xs text-muted">Decode tok/s от длины контекста</h2>
                <p className="font-mono text-xs text-muted">
                  <span className="text-rust">Strata</span>
                  {"  "}
                  <span className="text-brass">Pascal</span>
                  {mtpOn ? "  MTP" : ""}
                </p>
              </div>
              {ChartView ? (
                <ChartView rows={rows} showMtp={mtpOn} />
              ) : (
                <div className="h-64 bg-bg" />
              )}
            </article>
          </section>
        </div>

        <section className="grid gap-3 md:grid-cols-2">
          <Note
            title="Attention на dp4a, не на fp16"
            body="Документация RustingStrata прямо пишет: на sm_61 prefill attention идёт в FP32, потому что f16×2 мёртв, а dp4a используется в GEMM весов. PascalStrata квантует Q и K в int8 с масштабом на голову и собирает скаляр через __dp4a. Softmax остаётся FP32. На Maxwell этого пути нет."
          />
          <Note
            title="Flash-decode на все SM"
            body="У GQA четыре KV-головы и десять SM на 1060 — шесть процессоров спят, пока один блок везёт всю длину. Ядро запускает несколько сплитов на голову, каждый варп держит свои 4 канала из 128 и отдаёт частичный softmax. Сведение — второй маленький запуск."
          />
          <Note
            title="T3 не ради красоты, а ради экспертов"
            body="На 6 ГБ при 131k Q8-кэш съедает слоты горячих экспертов, и MoE падает в RAM. T3 (50 байт на 128 значений) оставляет кэш на карте. Prefill при этом не занимает гигабайт scratch: на маленькой карте выгоднее короткий чанк и живые эксперты, чем длинный чанк и CPU."
          />
          <Note
            title="MTP, когда шаг уже на GPU"
            body="Черновик из 4 токенов проверяется одним проходом: K и V читаются один раз на пачку, а не четыре. Если шаг всё ещё сидит на CPU-экспертах, принятие не окупается — планировщик это показывает и MTP не рисует как выигрыш."
          />
        </section>

        <section className="grid gap-4 border border-line bg-surface p-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-sm">Микроядро dp4a</h2>
            <p className="text-sm leading-relaxed text-muted">
              Настоящий проход внимания: FP32 против int8 dot-4, {micro ? micro.qHeads : 16} голов,{" "}
              dim {micro ? micro.dim : 128}, длина {micro ? micro.seq : 1536}. Это браузер, не 1060.
              Смысл прогона — ошибка квантования и сколько байт KV двигается на группу голов.
            </p>
            <button
              type="button"
              onClick={runKernel}
              disabled={microBusy}
              className="w-fit border border-brass bg-bg px-4 py-2 text-sm text-brass disabled:opacity-50"
            >
              {microBusy ? "Считает…" : "Прогнать ядро"}
            </button>
            {micro ? (
              <dl className="grid grid-cols-2 gap-y-2 font-mono text-sm tabular-nums">
                <dt className="text-muted">max |Δ| выхода</dt>
                <dd className="text-right">{micro.maxAbs.toExponential(2)}</dd>
                <dt className="text-muted">RMS ошибки</dt>
                <dd className="text-right">{micro.rms.toExponential(2)}</dd>
                <dt className="text-muted">Байт KV, FP32 путь</dt>
                <dd className="text-right">{(micro.bytesFp32 / 1024).toFixed(0)} КБ</dd>
                <dt className="text-muted">Байт KV, dp4a</dt>
                <dd className="text-right text-brass">{(micro.bytesDp4a / 1024).toFixed(0)} КБ</dd>
                <dt className="text-muted">Время в браузере</dt>
                <dd className="text-right">
                  {micro.fp32Ms.toFixed(0)} / {micro.dp4aMs.toFixed(0)} мс
                </dd>
              </dl>
            ) : null}
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={src === "cu"}
                onClick={() => setSrc("cu")}
                className={
                  src === "cu"
                    ? "border border-brass px-3 py-2 font-mono text-xs text-brass"
                    : "border border-line px-3 py-2 font-mono text-xs text-muted"
                }
              >
                flash_decode_dp4a.cu
              </button>
              <button
                type="button"
                aria-pressed={src === "rs"}
                onClick={() => setSrc("rs")}
                className={
                  src === "rs"
                    ? "border border-brass px-3 py-2 font-mono text-xs text-brass"
                    : "border border-line px-3 py-2 font-mono text-xs text-muted"
                }
              >
                schedule.rs
              </button>
              <button
                type="button"
                onClick={copySource}
                className="ml-auto border border-line px-3 py-2 font-mono text-xs text-muted"
              >
                {copied ? "Скопировано" : "Копировать"}
              </button>
            </div>
            <pre className="max-h-96 overflow-auto border border-line bg-bg p-3 font-mono text-xs leading-relaxed text-fg">
              {source}
            </pre>
          </div>
        </section>

        <footer className="border-t border-line pt-4 text-xs leading-relaxed text-muted">
          Крыша не обещает бит-в-бит GGUF и не заменяет прогон. Она фиксирует, куда на sm_61 девается
          шаг: FP32 attention, недогруз SM, вытеснение экспертов, PCIe, если KV не влез. P40 в списке
          карт — ориентир из публичных замеров RustingStrata, не калибровка этой модели.
        </footer>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-mono text-xs text-muted">{label}</span>
      {children}
    </label>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between gap-2 font-mono text-xs text-muted">
        {label}
        <span className="tabular-nums text-fg">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </label>
  );
}

function Toggle({
  on,
  title,
  text,
  set,
}: {
  on: boolean;
  title: string;
  text: string;
  set: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => set(!on)}
      className="border border-line bg-bg px-3 py-2 text-left"
    >
      <span className="flex items-center justify-between gap-2 font-mono text-xs">
        <span className={on ? "text-brass" : "text-muted"}>{title}</span>
        <span className="text-muted">{on ? "вкл" : "выкл"}</span>
      </span>
      <span className="mt-1 block text-xs leading-relaxed text-muted">{text}</span>
    </button>
  );
}

function Stat({
  kicker,
  value,
  unit,
  detail,
  tone,
}: {
  kicker: string;
  value: string;
  unit: string;
  detail: string;
  tone: "brass" | "rust";
}) {
  return (
    <article className="border border-line bg-surface p-4">
      <p className="font-mono text-xs text-muted">{kicker}</p>
      <p className={`mt-2 font-mono text-4xl tabular-nums ${tone === "brass" ? "text-brass" : "text-rust"}`}>
        {value}
      </p>
      <p className="mt-1 font-mono text-xs text-fg">{unit}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{detail}</p>
    </article>
  );
}

function BarRow({
  label,
  seconds,
  parts,
  max,
}: {
  label: string;
  seconds: number;
  parts: { attn: number; weights: number; cpu: number; launch: number };
  max: number;
}) {
  const segs = [
    { k: "attn", v: parts.attn, cls: "bg-brass" },
    { k: "weights", v: parts.weights, cls: "bg-fg" },
    { k: "cpu", v: parts.cpu, cls: "bg-rust" },
    { k: "launch", v: parts.launch, cls: "bg-muted" },
  ];
  const sum = segs.reduce((a, s) => a + s.v, 0) || 1;
  return (
    <div className="grid grid-cols-[4.5rem_1fr] items-center gap-2">
      <span className="font-mono text-xs text-muted">{label}</span>
      <div className="h-3 w-full bg-bg">
        <div className="flex h-3" style={{ width: `${max > 0 ? (seconds / max) * 100 : 0}%` }}>
          {segs.map((s) => (
            <div key={s.k} className={s.cls} style={{ width: `${(s.v / sum) * 100}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SmRow({
  label,
  sms,
  occ,
  tone,
}: {
  label: string;
  sms: number;
  occ: number;
  tone: "brass" | "rust";
}) {
  const lit = Math.round(occ * sms);
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-xs text-muted">
        <span>{label}</span>
        <span className="tabular-nums">
          {lit}/{sms}
        </span>
      </div>
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: sms }, (_, i) => (
          <span
            key={i}
            className={`size-3 ${i < lit ? (tone === "brass" ? "bg-brass" : "bg-rust") : "bg-bg"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Note({ title, body }: { title: string; body: string }) {
  return (
    <article className="border border-line bg-surface p-4">
      <h2 className="text-balance font-mono text-sm text-brass">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-pretty text-muted">{body}</p>
    </article>
  );
}
