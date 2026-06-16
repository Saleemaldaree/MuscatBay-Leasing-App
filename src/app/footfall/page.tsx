import type { Metadata } from "next";
import { Users, BedDouble, Car, TrendingDown } from "lucide-react";
import { data } from "@/lib/data";
import { fmt } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { GroupedBars, ChartLegend } from "@/components/charts";
import { VehiclesCard } from "./vehicles-card";

export const metadata: Metadata = { title: "Footfall" };

export default function FootfallPage() {
  const { guests: g, veh: v } = data;
  const gr = g.months.map((m, i) => ({ name: m, Guests: g.guests[i], Residents: g.residents[i] }));

  return (
    <>
      <PageHeader title="Community & footfall" subtitle="Guests, residents and vehicle access" />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard tone="success" icon={Users} label="Guests YTD" value={fmt(g.ytd_guests)} sub="Jan–Jun 2026" />
        <StatCard tone="teal" icon={BedDouble} label="Hotel residents YTD" value={fmt(g.ytd_residents)} sub="Jan–Jun 2026" />
        <StatCard tone="assets" icon={Car} label="Vehicles 2025" value={fmt(v.total_2025)} sub="Full-year entries" />
        <StatCard
          tone={v.yoy_pct < 0 ? "danger" : "success"}
          icon={TrendingDown}
          label="Vehicles YoY"
          value={`${v.yoy_pct < 0 ? "▼" : "▲"} ${Math.abs(v.yoy_pct)}%`}
          subTone={v.yoy_pct < 0 ? "down" : "up"}
          sub={`${fmt(v.ytd_2026)} vs ${fmt(v.ytd_2025_same)}`}
        />
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <ChartCard title="Guests vs hotel residents" tag="2026">
          <ChartLegend items={[{ label: "Guests", color: "var(--secondary-active)" }, { label: "Hotel residents", color: "var(--primary-light)" }]} />
          <GroupedBars
            data={gr}
            series={[
              { key: "Guests", name: "Guests", color: "var(--secondary-active)" },
              { key: "Residents", name: "Hotel residents", color: "var(--primary-light)" },
            ]}
          />
        </ChartCard>
        <ChartCard title="Vehicles entering Muscat Bay">
          <VehiclesCard months={v.months} v2025={v.v2025} v2026={v.v2026} />
          <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">2026 data available Jan–May; later months pending at source.</p>
        </ChartCard>
      </div>
    </>
  );
}
