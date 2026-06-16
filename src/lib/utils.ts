import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const nf = new Intl.NumberFormat("en-US");
export const fmt = (n: number | null | undefined) => nf.format(Math.round(n || 0));
export const fmtK = (n: number) =>
  Math.abs(n) >= 1000 ? (n / 1000).toFixed(n % 1000 ? 1 : 0) + "k" : String(Math.round(n));
export const omr = (n: number | null | undefined) => "OMR " + nf.format(Math.round(n || 0));
export const signPct = (n: number) => (n > 0 ? "+" : "") + n.toFixed(1) + "%";

/** Shared icon-button styling used in the topbar. */
export const iconBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] " +
  "bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-design";
