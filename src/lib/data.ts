import leasingRaw from "@/data/leasing.json";

export interface ResRow {
  zone: string;
  type: string;
  nat: string;
  rent: number | null;
  start: string | null;
  end: string | null;
  bucket: string;
  active: boolean;
}
export interface ComRow {
  tenant: string;
  type: string;
  loc: string;
  rent: number | null;
  arr: string;
  start: string | null;
  end: string | null;
  bucket: string;
  active: boolean;
}
export interface NameVal {
  name: string;
  value: number;
}

export interface LeasingData {
  meta: { today: string; currency: string };
  res: {
    count: number;
    active: number;
    expired: number;
    rent_total: number;
    rent_active: number;
    by_zone: Record<string, number>;
    by_type: Record<string, number>;
    by_nat: Record<string, number>;
    by_bucket: Record<string, number>;
    table: ResRow[];
  };
  com: {
    count: number;
    active: number;
    rent_total: number;
    fixed_n: number;
    revshare_n: number;
    waiver_n: number;
    by_arr: Record<string, number>;
    by_loc: Record<string, number>;
    by_rent: NameVal[];
    table: ComRow[];
  };
  spar: {
    months: string[];
    sales: number[];
    nob: number[];
    basket: number[];
    daily: Record<string, { sales: (number | null)[] }>;
    partial: string[];
    ytd_sales: number;
    ytd_nob: number;
  };
  guests: {
    months: string[];
    guests: number[];
    residents: number[];
    partial: string[];
    ytd_guests: number;
    ytd_residents: number;
  };
  veh: {
    months: string[];
    v2025: (number | null)[];
    v2026: (number | null)[];
    n2026: number;
    ytd_2025_same: number;
    ytd_2026: number;
    yoy_pct: number;
    total_2025: number;
  };
}

export const data = leasingRaw as unknown as LeasingData;

/** Bucket → semantic colour for the renewal pipeline. */
export const BUCKET_COLOR: Record<string, string> = {
  Expired: "var(--status-danger)",
  "0–90 days": "var(--status-stale)",
  "91–180 days": "var(--status-warning)",
  "181–365 days": "var(--secondary-active)",
  "365+ days": "var(--status-normal)",
  Unknown: "var(--status-missing)",
};
export const BUCKET_ORDER = ["Expired", "0–90 days", "91–180 days", "181–365 days", "365+ days"];
