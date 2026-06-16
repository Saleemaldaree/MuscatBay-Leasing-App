import type { Metadata } from "next";
import { ShoppingBag, ReceiptText, Coins, TrendingUp } from "lucide-react";
import { data } from "@/lib/data";
import { fmt, omr } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/card";
import { ComboBarLine, VBars, ChartLegend } from "@/components/charts";
import { DailySales } from "./daily-sales";

export const metadata: Metadata = { title: "Retail" };

export default function RetailPage() {
  const s = data.spar;
  const combo = s.months.map((m, i) => ({ name: m, sales: s.sales[i], nob: s.nob[i] }));
  const basket = s.months.map((m, i) => ({ name: m, value: s.basket[i] }));
  const best = s.months[s.sales.indexOf(Math.max(...s.sales))];
  const avg = (s.ytd_sales / s.ytd_nob).toFixed(2);

  return (
    <>
      <PageHeader title="Retail performance" subtitle="SPAR Muscat Bay · Jan–Jun 2026" />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard tone="info" icon={ShoppingBag} label="Sales YTD" value={omr(s.ytd_sales)} sub="Jan–Jun 2026" />
        <StatCard tone="teal" icon={ReceiptText} label="Transactions YTD" value={fmt(s.ytd_nob)} unit="bills" />
        <StatCard tone="assets" icon={Coins} label="Avg basket" value={avg} unit="OMR" />
        <StatCard tone="success" icon={TrendingUp} label="Best month" value={best} sub={omr(Math.max(...s.sales))} />
      </div>

      <div className="mt-3.5">
        <ChartCard title="Monthly sales & transactions" tag="OMR · bills">
          <ChartLegend items={[{ label: "Sales (OMR)", color: "var(--secondary)" }, { label: "Transactions", color: "var(--chart-3)" }]} />
          <ComboBarLine data={combo} />
          <p className="mt-1 text-[11.5px] text-[var(--muted-foreground)]">Jun reflects partial month-to-date data only.</p>
        </ChartCard>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <ChartCard title="Average basket value" tag="OMR / bill">
          <VBars data={basket} color="var(--chart-5)" />
        </ChartCard>
        <ChartCard title="Daily sales">
          <DailySales months={s.months} daily={s.daily} partial={s.partial} />
        </ChartCard>
      </div>
    </>
  );
}
