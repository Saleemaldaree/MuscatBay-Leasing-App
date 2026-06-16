import type { Metadata } from "next";
import { Building2, Wallet, Handshake, Store } from "lucide-react";
import { data } from "@/lib/data";
import { omr } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { HBars, Donut, ChartLegend } from "@/components/charts";
import { CommercialTable } from "./commercial-table";

export const metadata: Metadata = { title: "Commercial" };

const ARRC: Record<string, string> = {
  "Fixed rent": "var(--primary-light)",
  "Revenue share": "var(--secondary-active)",
  "Rent waiver": "var(--status-warning)",
  Other: "var(--chart-gray)",
};

export default function CommercialPage() {
  const c = data.com;
  const rentData = c.by_rent.slice(0, 8).map((x) => ({
    name: x.name.length > 20 ? x.name.slice(0, 19) + "…" : x.name,
    value: x.value,
  }));
  const arrData = Object.entries(c.by_arr)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value, color: ARRC[name] ?? "var(--chart-gray)" }));
  const top = c.by_rent[0];

  return (
    <>
      <PageHeader title="Commercial leasing" subtitle="Tenants, rent roll and arrangements" />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard tone="assets" icon={Building2} label="Commercial tenants" value={c.count} sub={`${c.active} active`} />
        <StatCard tone="primary" icon={Wallet} label="Fixed monthly rent" value={omr(c.rent_total)} unit="/mo" sub={`${c.fixed_n} fixed-rent leases`} />
        <StatCard tone="teal" icon={Handshake} label="Revenue-share" value={c.revshare_n} sub="Profit-share deals" />
        <StatCard tone="amber" icon={Store} label="Rent waivers" value={c.waiver_n} sub="Grace-period tenants" />
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <ChartCard title="Rent by tenant" tag="OMR / mo" className="lg:col-span-2">
          <HBars data={rentData} color="var(--primary-light)" yWidth={140} money height={320} />
          {top && (
            <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">
              {top.name} is the anchor tenant — {Math.round((top.value / c.rent_total) * 100)}% of commercial rent.
            </p>
          )}
        </ChartCard>
        <ChartCard title="Arrangement mix">
          <ChartLegend items={arrData.map((a) => ({ label: `${a.name} (${a.value})`, color: a.color }))} />
          <Donut data={arrData} />
        </ChartCard>
      </div>

      <div className="mt-3.5">
        <ChartCard title="Commercial rent roll">
          <CommercialTable rows={c.table} />
        </ChartCard>
      </div>
    </>
  );
}
