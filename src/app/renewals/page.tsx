import type { Metadata } from "next";
import { CalendarClock, AlarmClock, CalendarRange, ShieldCheck } from "lucide-react";
import { data, BUCKET_ORDER, BUCKET_COLOR } from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { VBars } from "@/components/charts";
import { RenewalsTable, type RenewalRow } from "./renewals-table";

export const metadata: Metadata = { title: "Renewals" };

export default function RenewalsPage() {
  const { res, com } = data;
  const rows: RenewalRow[] = [
    ...res.table.map((r) => ({ scope: "Residential", ref: r.zone, type: r.type, rent: r.rent, end: r.end, bucket: r.bucket })),
    ...com.table.map((r) => ({ scope: "Commercial", ref: r.tenant, type: r.type, rent: r.rent, end: r.end, bucket: r.bucket })),
  ];
  const counts: Record<string, number> = {};
  for (const r of rows) counts[r.bucket] = (counts[r.bucket] || 0) + 1;
  const pipe = BUCKET_ORDER.filter((b) => counts[b]).map((b) => ({ name: b, value: counts[b], color: BUCKET_COLOR[b] }));

  const overdue = counts["Expired"] || 0;
  const soon = counts["0–90 days"] || 0;
  const half = counts["91–180 days"] || 0;
  const activeTotal = res.active + com.active;

  return (
    <>
      <PageHeader title="Renewals" subtitle="Leases by urgency · residential and commercial" />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard tone="danger" icon={CalendarClock} label="Overdue" value={overdue} sub="Past end-date" />
        <StatCard tone="amber" icon={AlarmClock} label="Next 90 days" value={soon} sub="Expiring soon" />
        <StatCard tone="info" icon={CalendarRange} label="91–180 days" value={half} sub="Plan ahead" />
        <StatCard tone="success" icon={ShieldCheck} label="Active leases" value={activeTotal} sub="Not due yet" />
      </div>

      <div className="mt-3.5">
        <ChartCard title="Renewal pipeline" tag="all leases">
          <VBars data={pipe} />
        </ChartCard>
      </div>

      <div className="mt-3.5">
        <ChartCard title="Renewal worklist">
          <RenewalsTable rows={rows} />
        </ChartCard>
      </div>
    </>
  );
}
