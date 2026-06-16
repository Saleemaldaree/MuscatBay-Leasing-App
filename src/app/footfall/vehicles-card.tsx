"use client";

import { useState } from "react";
import { GroupedBars, ChartLegend } from "@/components/charts";
import { cn } from "@/lib/utils";

type Mode = "both" | "2025" | "2026";

export function VehiclesCard({
  months,
  v2025,
  v2026,
}: {
  months: string[];
  v2025: (number | null)[];
  v2026: (number | null)[];
}) {
  const [mode, setMode] = useState<Mode>("both");
  const data = months.map((m, i) => ({ name: m, "2025": v2025[i], "2026": v2026[i] }));
  const series = [
    ...(mode !== "2026" ? [{ key: "2025", name: "2025", color: "var(--chart-gray)" }] : []),
    ...(mode !== "2025" ? [{ key: "2026", name: "2026", color: "var(--secondary-active)" }] : []),
  ];

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <ChartLegend items={series.map((s) => ({ label: s.name, color: s.color }))} />
        <div className="flex gap-1 rounded-[var(--radius-md)] bg-[var(--muted)] p-1">
          {(["both", "2025", "2026"] as const).map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setMode(o)}
              className={cn(
                "rounded-[5px] px-2.5 py-1 text-[12px] font-semibold transition-design",
                mode === o
                  ? "bg-[var(--card)] text-[var(--primary)] shadow-card dark:text-[var(--secondary)]"
                  : "text-[var(--muted-foreground)]",
              )}
            >
              {o === "both" ? "Both" : o}
            </button>
          ))}
        </div>
      </div>
      <GroupedBars data={data} series={series} />
    </div>
  );
}
