import { Wallet, FileText, CalendarClock, ShoppingBag, Users, Car } from "lucide-react";
import { data } from "@/lib/data";
import { fmt, omr } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { Donut, AreaTrend, MiniArea, GroupedBars, ChartLegend } from "@/components/charts";

export default function DashboardPage() {
  const { res, com, spar, guests, veh } = data;
  const leaseVal = res.rent_total + com.rent_total;
  const needRenew = res.expired + (com.count - com.active);

  const footData = guests.months.map((m, i) => ({ name: m, Guests: guests.guests[i], Residents: guests.residents[i] }));
  const salesData = spar.months.map((m, i) => ({ name: m, value: spar.sales[i] }));
  const vehData = veh.months.map((m, i) => ({ name: m, "2025": veh.v2025[i], "2026": veh.v2026[i] }));

  return (
    <>
      <PageHeader title="Executive overview" subtitle={`Leasing portfolio, retail and community · as of ${data.meta.today}`} />

      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-6">
        <StatCard tone="teal" icon={Wallet} label="Monthly leasing value" value={omr(leaseVal)} sub={`Resi ${fmt(res.rent_total)} · Comm ${fmt(com.rent_total)}`} />
        <StatCard tone="primary" icon={FileText} label="Lease agreements" value={res.count + com.count} sub={`${res.active + com.active} active · ${needRenew} renewals`} />
        <StatCard tone="amber" icon={CalendarClock} label="Renewals to action" value={needRenew} sub="Past end-date" />
        <StatCard tone="info" icon={ShoppingBag} label="Retail YTD (SPAR)" value={omr(spar.ytd_sales)} sub={`${fmt(spar.ytd_nob)} bills`} />
        <StatCard tone="success" icon={Users} label="Visitors YTD 2026" value={fmt(guests.ytd_guests)} sub={`+ ${fmt(guests.ytd_residents)} residents`} />
        <StatCard tone={veh.yoy_pct < 0 ? "danger" : "success"} icon={Car} label="Vehicles YTD 2026" value={fmt(veh.ytd_2026)} subTone={veh.yoy_pct < 0 ? "down" : "up"} sub={`${veh.yoy_pct < 0 ? "▼" : "▲"} ${Math.abs(veh.yoy_pct)}% vs 2025`} />
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <ChartCard title="Monthly leasing value" tag="OMR / mo">
          <ChartLegend items={[{ label: "Residential", color: "var(--secondary)" }, { label: "Commercial", color: "var(--primary-light)" }]} />
          <Donut
            data={[
              { name: "Residential", value: res.rent_total, color: "var(--secondary)" },
              { name: "Commercial", value: com.rent_total, color: "var(--primary-light)" },
            ]}
            unit="OMR"
          />
          <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">
            Plus {com.revshare_n} revenue-share and {com.waiver_n} waiver deals.
          </p>
        </ChartCard>

        <ChartCard title="Visitor footfall" tag="2026" className="lg:col-span-2">
          <ChartLegend items={[{ label: "Guests", color: "var(--secondary-active)" }, { label: "Hotel residents", color: "var(--primary-light)" }]} />
          <AreaTrend
            data={footData}
            series={[
              { key: "Guests", name: "Guests", color: "var(--secondary-active)" },
              { key: "Residents", name: "Hotel residents", color: "var(--primary-light)" },
            ]}
          />
        </ChartCard>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <ChartCard title="Retail sales momentum" tag="SPAR · OMR">
          <MiniArea data={salesData} color="var(--chart-3)" />
        </ChartCard>
        <ChartCard title="Vehicles entering — 2025 vs 2026">
          <ChartLegend items={[{ label: "2025", color: "var(--chart-gray)" }, { label: "2026", color: "var(--secondary-active)" }]} />
          <GroupedBars
            data={vehData}
            series={[
              { key: "2025", name: "2025", color: "var(--chart-gray)" },
              { key: "2026", name: "2026", color: "var(--secondary-active)" },
            ]}
          />
        </ChartCard>
      </div>
    </>
  );
}
