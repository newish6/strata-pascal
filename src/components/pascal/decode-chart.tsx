import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fmtTok } from "@/lib/pascal/roofline";

export type ChartRow = {
  label: string;
  strata: number;
  pascal: number;
  mtp: number | null;
};

type TipPayload = { name?: string; value?: number; color?: string };

function Tip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-line bg-surface px-3 py-2 text-xs shadow-none">
      <div className="font-mono text-muted">{label}</div>
      {payload.map((item) => (
        <div key={item.name} className="font-mono text-fg">
          <span style={{ color: item.color }}>{item.name}</span> {fmtTok(item.value ?? 0)} tok/s
        </div>
      ))}
    </div>
  );
}

const axis = {
  stroke: "var(--color-muted)",
  fontSize: 11,
  fontFamily: "var(--font-mono)",
  tickLine: false,
  axisLine: false,
};

export function DecodeChart({ rows, showMtp }: { rows: ChartRow[]; showMtp: boolean }) {
  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--color-line)" vertical={false} />
          <XAxis dataKey="label" {...axis} />
          <YAxis {...axis} width={36} />
          <Tooltip content={<Tip />} />
          <Line
            type="monotone"
            dataKey="strata"
            name="Strata"
            stroke="var(--color-rust)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="pascal"
            name="Pascal"
            stroke="var(--color-brass)"
            strokeWidth={2}
            dot={false}
          />
          {showMtp ? (
            <Line
              type="monotone"
              dataKey="mtp"
              name="MTP"
              stroke="var(--color-fg)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              connectNulls
            />
          ) : null}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
