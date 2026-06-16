"use client";

import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { fmt } from "@/lib/utils";
import type { ComRow } from "@/lib/data";

const arrTone: Record<string, BadgeTone> = {
  "Fixed rent": "info",
  "Revenue share": "accent",
  "Rent waiver": "warn",
  Other: "neutral",
};

const columns: Column<ComRow>[] = [
  { key: "tenant", label: "Tenant" },
  { key: "type", label: "Type" },
  { key: "loc", label: "Location" },
  { key: "rent", label: "Rent/mo", numeric: true, render: (r) => (r.rent ? fmt(r.rent) : "—"), sortValue: (r) => r.rent ?? -1 },
  { key: "arr", label: "Arrangement", render: (r) => <Badge tone={arrTone[r.arr] ?? "neutral"}>{r.arr}</Badge> },
  { key: "end", label: "End", sortValue: (r) => r.end ?? "9999" },
  {
    key: "active",
    label: "Status",
    render: (r) => <Badge tone={r.active ? "ok" : "danger"}>{r.active ? "Active" : "Renewal"}</Badge>,
    sortValue: (r) => (r.active ? 1 : 0),
  },
];

export function CommercialTable({ rows }: { rows: ComRow[] }) {
  return (
    <DataTable
      rows={rows}
      columns={columns}
      searchKeys={["tenant", "type", "loc"]}
      initialSortKey="rent"
      initialSortDir={-1}
    />
  );
}
