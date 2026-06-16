"use client";

import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { fmt } from "@/lib/utils";
import type { ResRow } from "@/lib/data";

const columns: Column<ResRow>[] = [
  { key: "zone", label: "Zone" },
  { key: "type", label: "Type" },
  { key: "nat", label: "Nationality" },
  { key: "rent", label: "Rent/mo", numeric: true, render: (r) => (r.rent ? fmt(r.rent) : "—"), sortValue: (r) => r.rent ?? -1 },
  { key: "start", label: "Start" },
  { key: "end", label: "End", sortValue: (r) => r.end ?? "9999" },
  {
    key: "active",
    label: "Status",
    render: (r) => <Badge tone={r.active ? "ok" : "danger"}>{r.active ? "Active" : "Renewal"}</Badge>,
    sortValue: (r) => (r.active ? 1 : 0),
  },
];

export function ResidentialTable({ rows }: { rows: ResRow[] }) {
  return <DataTable rows={rows} columns={columns} searchKeys={["zone", "type", "nat"]} initialSortKey="end" />;
}
