"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Line,
  AreaChart,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";
import { fmt, fmtK } from "@/lib/utils";

/** Recharts writes colours as SVG attributes, where `var(--x)` does not resolve.
 *  Series colours are theme-independent tokens, so resolve them to hex at render. */
function resolve(color: string): string {
  if (typeof window === "undefined" || !color.startsWith("var(")) return color;
  const name = color.slice(4, -1).trim();
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || color;
}

const tooltipProps = {
  contentStyle: {
    background: "var(--popover)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    color: "var(--foreground)",
    fontSize: 12,
    boxShadow: "var(--shadow-card-lg)",
  },
  labelStyle: { color: "var(--muted-foreground)", fontWeight: 600, marginBottom: 4 },
  itemStyle: { color: "var(--foreground)", padding: 0 },
};

const tick = { fontSize: 12 };

function Frame({ height = 280, children }: { height?: number; children: React.ReactElement }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div style={{ width: "100%", height }}>
      {mounted ? <ResponsiveContainer>{children}</ResponsiveContainer> : null}
    </div>
  );
}

export function ChartLegend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-medium text-[var(--muted-foreground)]">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: it.color }} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

export function Donut({
  data,
  height = 260,
  unit,
}: {
  data: { name: string; value: number; color: string }[];
  height?: number;
  unit?: string;
}) {
  return (
    <Frame height={height}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={2} strokeWidth={3}>
          {data.map((d) => (
            <Cell key={d.name} fill={resolve(d.color)} />
          ))}
        </Pie>
        <Tooltip {...tooltipProps} formatter={(v) => `${fmt(Number(v))}${unit ? " " + unit : ""}`} />
      </PieChart>
    </Frame>
  );
}

export function HBars({
  data,
  color = "var(--chart-1)",
  height = 280,
  yWidth = 110,
  money = false,
}: {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
  yWidth?: number;
  money?: boolean;
}) {
  const f = money ? fmtK : (n: number) => String(Math.round(n));
  return (
    <Frame height={height}>
      <BarChart data={data} layout="vertical" margin={{ left: 4, right: 30, top: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" tick={tick} tickFormatter={(v) => f(Number(v))} tickLine={false} />
        <YAxis type="category" dataKey="name" width={yWidth} tick={tick} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipProps} cursor={{ fill: "var(--muted)", opacity: 0.45 }} formatter={(v) => f(Number(v))} />
        <Bar dataKey="value" fill={resolve(color)} radius={[0, 5, 5, 0]} barSize={15}>
          <LabelList dataKey="value" position="right" fontSize={11} formatter={(v) => f(Number(v))} />
        </Bar>
      </BarChart>
    </Frame>
  );
}

export function VBars({
  data,
  color = "var(--chart-1)",
  height = 280,
  showLabel = true,
}: {
  data: { name: string; value: number; color?: string }[];
  color?: string;
  height?: number;
  showLabel?: boolean;
}) {
  return (
    <Frame height={height}>
      <BarChart data={data} margin={{ left: 0, right: 8, top: 18, bottom: 4 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="name" tick={tick} interval={0} tickLine={false} />
        <YAxis tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={42} />
        <Tooltip {...tooltipProps} cursor={{ fill: "var(--muted)", opacity: 0.45 }} formatter={(v) => fmt(Number(v))} />
        <Bar dataKey="value" radius={[5, 5, 0, 0]} barSize={40} fill={resolve(color)}>
          {data.map((d) => (
            <Cell key={d.name} fill={resolve(d.color ?? color)} />
          ))}
          {showLabel && <LabelList dataKey="value" position="top" fontSize={11} formatter={(v) => fmtK(Number(v))} />}
        </Bar>
      </BarChart>
    </Frame>
  );
}

type Row = Record<string, number | string | null>;

export function GroupedBars({
  data,
  series,
  height = 300,
}: {
  data: Row[];
  series: { key: string; name: string; color: string }[];
  height?: number;
}) {
  return (
    <Frame height={height}>
      <BarChart data={data} margin={{ left: 0, right: 6, top: 18, bottom: 4 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="name" tick={tick} tickLine={false} />
        <YAxis tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={42} />
        <Tooltip {...tooltipProps} cursor={{ fill: "var(--muted)", opacity: 0.45 }} formatter={(v) => (v == null ? "TBC" : fmt(Number(v)))} />
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={resolve(s.color)} radius={[4, 4, 0, 0]} barSize={14} />
        ))}
      </BarChart>
    </Frame>
  );
}

export function AreaTrend({
  data,
  series,
  height = 280,
}: {
  data: Row[];
  series: { key: string; name: string; color: string }[];
  height?: number;
}) {
  return (
    <Frame height={height}>
      <AreaChart data={data} margin={{ left: 0, right: 10, top: 10, bottom: 4 }}>
        <defs>
          {series.map((s) => {
            const c = resolve(s.color);
            return (
              <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c} stopOpacity={0.3} />
                <stop offset="100%" stopColor={c} stopOpacity={0} />
              </linearGradient>
            );
          })}
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="name" tick={tick} tickLine={false} />
        <YAxis tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={42} />
        <Tooltip {...tooltipProps} formatter={(v) => fmt(Number(v))} />
        {series.map((s) => (
          <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={resolve(s.color)} strokeWidth={2.5} fill={`url(#grad-${s.key})`} dot={false} />
        ))}
      </AreaChart>
    </Frame>
  );
}

export function ComboBarLine({
  data,
  height = 320,
}: {
  data: { name: string; sales: number; nob: number }[];
  height?: number;
}) {
  return (
    <Frame height={height}>
      <ComposedChart data={data} margin={{ left: 0, right: 6, top: 18, bottom: 4 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="name" tick={tick} tickLine={false} />
        <YAxis yAxisId="l" tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={44} />
        <YAxis yAxisId="r" orientation="right" tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={40} />
        <Tooltip {...tooltipProps} cursor={{ fill: "var(--muted)", opacity: 0.45 }} formatter={(v) => fmt(Number(v))} />
        <Bar yAxisId="l" dataKey="sales" name="Sales (OMR)" fill={resolve("var(--secondary)")} radius={[5, 5, 0, 0]} barSize={30} />
        <Line yAxisId="r" dataKey="nob" name="Transactions" stroke={resolve("var(--chart-3)")} strokeWidth={3} dot={{ r: 3 }} />
      </ComposedChart>
    </Frame>
  );
}

export function MiniArea({
  data,
  color = "var(--secondary-active)",
  height = 260,
}: {
  data: { name: string | number; value: number }[];
  color?: string;
  height?: number;
}) {
  const c = resolve(color);
  return (
    <Frame height={height}>
      <AreaChart data={data} margin={{ left: 0, right: 10, top: 12, bottom: 4 }}>
        <defs>
          <linearGradient id="grad-mini" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c} stopOpacity={0.28} />
            <stop offset="100%" stopColor={c} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="name" tick={tick} tickLine={false} interval="preserveStartEnd" />
        <YAxis tick={tick} tickFormatter={(v) => fmtK(Number(v))} axisLine={false} tickLine={false} width={42} />
        <Tooltip {...tooltipProps} formatter={(v) => fmt(Number(v))} />
        <Area type="monotone" dataKey="value" stroke={c} strokeWidth={2.5} fill="url(#grad-mini)" dot={false} />
      </AreaChart>
    </Frame>
  );
}
