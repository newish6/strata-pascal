import { a as CartesianGrid, i as Line, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
import { n as fmtTok } from "./routes-TZhkGfsx.mjs";
import { Ut as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/decode-chart-Zvg8sODJ.js
var import_jsx_runtime = require_jsx_runtime();
function Tip({ active, payload, label }) {
	if (!active || !payload?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-line bg-surface px-3 py-2 text-xs shadow-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-mono text-muted",
			children: label
		}), payload.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "font-mono text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: { color: item.color },
					children: item.name
				}),
				" ",
				fmtTok(item.value ?? 0),
				" tok/s"
			]
		}, item.name))]
	});
}
var axis = {
	stroke: "var(--color-muted)",
	fontSize: 11,
	fontFamily: "var(--font-mono)",
	tickLine: false,
	axisLine: false
};
function DecodeChart({ rows, showMtp }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-64 w-full min-w-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data: rows,
				margin: {
					top: 8,
					right: 8,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--color-line)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						...axis
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						...axis,
						width: 36
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, {}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "strata",
						name: "Strata",
						stroke: "var(--color-rust)",
						strokeWidth: 2,
						dot: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "pascal",
						name: "Pascal",
						stroke: "var(--color-brass)",
						strokeWidth: 2,
						dot: false
					}),
					showMtp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "mtp",
						name: "MTP",
						stroke: "var(--color-fg)",
						strokeWidth: 1.5,
						strokeDasharray: "4 4",
						dot: false,
						connectNulls: true
					}) : null
				]
			})
		})
	});
}
export { DecodeChart };
