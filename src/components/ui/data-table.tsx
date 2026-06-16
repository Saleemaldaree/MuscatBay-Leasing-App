"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  label: string;
  numeric?: boolean;
  render?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

export function DataTable<T>({
  columns,
  rows,
  searchKeys,
  initialSortKey,
  initialSortDir = 1,
  maxHeight = 480,
}: {
  columns: Column<T>[];
  rows: T[];
  searchKeys?: (keyof T)[];
  initialSortKey?: string;
  initialSortDir?: 1 | -1;
  maxHeight?: number;
}) {
  const [q, setQ] = useState("");
  const [sortKey, setSortKey] = useState(initialSortKey ?? columns[0].key);
  const [dir, setDir] = useState<1 | -1>(initialSortDir);

  const rowsView = useMemo(() => {
    let r = rows;
    if (q && searchKeys) {
      const s = q.toLowerCase();
      r = r.filter((row) => searchKeys.some((k) => String(row[k] ?? "").toLowerCase().includes(s)));
    }
    const col = columns.find((c) => c.key === sortKey);
    const acc = (row: T): string | number => {
      if (col?.sortValue) return col.sortValue(row);
      const v = (row as Record<string, unknown>)[sortKey];
      return typeof v === "number" ? v : String(v ?? "");
    };
    return [...r].sort((a, b) => {
      const x = acc(a);
      const y = acc(b);
      if (typeof x === "number" && typeof y === "number") return (x - y) * dir;
      return String(x).localeCompare(String(y)) * dir;
    });
  }, [rows, q, sortKey, dir, columns, searchKeys]);

  function toggle(key: string) {
    if (sortKey === key) setDir((d) => (d === 1 ? -1 : 1));
    else {
      setSortKey(key);
      setDir(1);
    }
  }

  return (
    <div>
      {searchKeys && (
        <div className="mb-3 flex h-9 max-w-xs items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] px-3">
          <Search className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            aria-label="Search table"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]"
          />
        </div>
      )}
      <div className="overflow-auto rounded-[var(--radius-md)] border border-[var(--border)]" style={{ maxHeight }}>
        <table className="w-full border-collapse text-[12.5px]" style={{ minWidth: 560 }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  onClick={() => toggle(c.key)}
                  className={cn(
                    "sticky top-0 z-10 cursor-pointer select-none whitespace-nowrap border-b border-[var(--border)] bg-[var(--muted)] px-3 py-2.5 font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
                    c.numeric ? "text-right" : "text-left",
                  )}
                >
                  <span className={cn("inline-flex items-center gap-1", c.numeric && "flex-row-reverse")}>
                    {c.label}
                    {sortKey === c.key ? (
                      dir === 1 ? (
                        <ChevronUp className="h-3 w-3" />
                      ) : (
                        <ChevronDown className="h-3 w-3" />
                      )
                    ) : (
                      <ChevronsUpDown className="h-3 w-3 opacity-40" />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rowsView.map((row, i) => (
              <tr key={i} className="transition-design hover:bg-[var(--muted)]">
                {columns.map((c) => {
                  const raw = (row as Record<string, unknown>)[c.key];
                  return (
                    <td
                      key={c.key}
                      className={cn(
                        "whitespace-nowrap border-b border-[var(--border)] px-3 py-2.5",
                        c.numeric && "tnum text-right font-semibold",
                      )}
                    >
                      {c.render ? c.render(row) : raw == null || raw === "" ? "—" : String(raw)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11.5px] text-[var(--muted-foreground)]">
        {rowsView.length} of {rows.length} records
      </p>
    </div>
  );
}
