"use client";

import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { fmt } from "@/lib/utils";

export interface RenewalRow {
  scope: string;
  ref: string;
  type: string;
  rent: number | null;
  end: string | null;
  bucket: string;
}

const bucketTone: Record<string, BadgeTone> = {
  Expired: "danger",
  "0–90 days": "warn",
  "91–180 days": "warn",
  "181–365 days": "accent",
  "365+ days": "ok",
  Unknown: "neutral",
};

const columns: Column<RenewalRow>[] = [
  { key: "scope", label: "Scope", render: (r) => <Badge tone={r.scope === "Commercial" ? "info" : "accent"}>{r.scope}</Badge> },
  { key: "ref", label: "Unit / Tenant" },
  { key: "type", label: "Type" },
  { key: "rent", label: "Rent/mo", numeric: true, render: (r) => (r.rent ? fmt(r.rent) : "—"), sortValue: (r) => r.rent ?? -1 },
  { key: "end", label: "End date", sortValue: (r) => r.end ?? "9999" },
  {
    key: "bucket",
    label: "Renewal",
    render: (r) => <Badge tone={bucketTone[r.bucket] ?? "neutral"}>{r.bucket}</Badge>,
    sortValue: (r) => r.end ?? "9999",
  },
];

export function RenewalsTable({ rows }: { rows: RenewalRow[] }) {
  return <DataTable rows={rows} columns={columns} searchKeys={["scope", "ref", "type"]} initialSortKey="end" />;
}
