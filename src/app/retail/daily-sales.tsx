"use client";

import { useState } from "react";
import { MiniArea } from "@/components/charts";
import { omr } from "@/lib/utils";

export function DailySales({
  months,
  daily,
  partial,
}: {
  months: string[];
  daily: Record<string, { sales: (number | null)[] }>;
  partial: string[];
}) {
  const [month, setMonth] = useState(months.includes("May") ? "May" : months[0]);
  
  let points: { name: number | string; value: number }[] = [];
  if (month === "Yearly") {
    let dayCount = 1;
    for (const m of months) {
      const s = daily[m]?.sales ?? [];
      for (const v of s) {
        if (v != null) {
          points.push({ name: dayCount++, value: v });
        }
      }
    }
  } else {
    const series = daily[month]?.sales ?? [];
    points = series
      .map((v, i) => ({ name: i + 1, value: v }))
      .filter((p): p is { name: number; value: number } => p.value != null);
  }
  
  const total = points.reduce((a, b) => a + b.value, 0);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          aria-label="Select month"
          className="h-8 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] px-2 text-[12.5px] font-semibold text-[var(--foreground)]"
        >
          <option value="Yearly">Yearly</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m} 2026
            </option>
          ))}
        </select>
        <span className="text-[12px] text-[var(--muted-foreground)]">
          {points.length} days · {omr(total)}
          {month !== "Yearly" && partial.includes(month) ? " · partial" : ""}
        </span>
      </div>
      <MiniArea data={points} />
    </div>
  );
}
