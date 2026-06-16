import type { Metadata } from "next";
import { Home, BadgeCheck, CalendarClock, Wallet } from "lucide-react";
import { data, BUCKET_ORDER, BUCKET_COLOR } from "@/lib/data";
import { omr } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { Donut, HBars, VBars, ChartLegend } from "@/components/charts";
import { ResidentialTable } from "./rent-roll-table";

export const metadata: Metadata = { title: "Residential" };

const PAL = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

export default function ResidentialPage() {
  const r = data.res;
  const zoneData = Object.entries(r.by_zone)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value], i) => ({ name, value, color: PAL[i % PAL.length] }));
  const typeData = Object.entries(r.by_type)
    .sort((a, b) => a[1] - b[1])
    .map(([name, value]) => ({ name, value }));
  const expData = BUCKET_ORDER.filter((b) => r.by_bucket[b]).map((b) => ({ name: b, value: r.by_bucket[b], color: BUCKET_COLOR[b] }));
  const nats = Object.entries(r.by_nat).sort((a, b) => b[1] - a[1]);
  const top = nats.slice(0, 10);
  const rest = nats.slice(10).reduce((s, e) => s + e[1], 0);
  const natData = [...top.map(([name, value]) => ({ name, value })), ...(rest ? [{ name: "Other", value: rest }] : [])];

  return (
    <>
      <PageHeader title="Residential leasing" subtitle="Anonymised rent roll · figures from source sheets" />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard tone="teal" icon={Home} label="Residential leases" value={r.count} sub={`${r.active} active · ${r.expired} renewals`} />
        <StatCard tone="primary" icon={Wallet} label="Monthly rent" value={omr(r.rent_total)} unit="/mo" sub="Contracted on file" />
        <StatCard tone="success" icon={BadgeCheck} label="Active leases" value={r.active} sub="Not past end-date" />
        <StatCard tone="danger" icon={CalendarClock} label="Need renewal" value={r.expired} sub="End date passed" />
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <ChartCard title="By zone">
          <ChartLegend items={zoneData.map((z) => ({ label: `${z.name} (${z.value})`, color: z.color }))} />
          <Donut data={zoneData} />
        </ChartCard>
        <ChartCard title="By unit type" tag={`${r.count} units`} className="lg:col-span-2">
          <HBars data={typeData} color="var(--primary-light)" yWidth={92} />
        </ChartCard>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <ChartCard title="Lease renewal pipeline" tag="by end date">
          <VBars data={expData} />
          <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">“Expired” means the end date has already passed → renewal action.</p>
        </ChartCard>
        <ChartCard title="Tenant nationality mix">
          <HBars data={natData} color="var(--secondary-active)" yWidth={104} height={320} />
        </ChartCard>
      </div>

      <div className="mt-3.5">
        <ChartCard title="Rent roll" tag="anonymised">
          <ResidentialTable rows={r.table} />
        </ChartCard>
      </div>
    </>
  );
}
