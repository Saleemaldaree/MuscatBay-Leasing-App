import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tone =
  | "primary"
  | "teal"
  | "info"
  | "amber"
  | "danger"
  | "success"
  | "assets"
  | "water"
  | "electricity"
  | "stp";

const TONES: Record<Tone, [string, string]> = {
  primary: ["var(--primary)", "rgba(78,68,86,.12)"],
  teal: ["var(--secondary-active)", "rgba(161,209,213,.22)"],
  info: ["var(--status-info)", "rgba(59,130,246,.12)"],
  amber: ["var(--status-warning)", "rgba(245,158,11,.14)"],
  danger: ["var(--status-danger)", "rgba(239,68,68,.12)"],
  success: ["var(--status-normal)", "rgba(34,197,94,.13)"],
  assets: ["var(--module-assets)", "rgba(139,127,148,.18)"],
  water: ["var(--module-water)", "rgba(59,126,210,.13)"],
  electricity: ["var(--module-electricity)", "rgba(232,168,56,.16)"],
  stp: ["var(--module-stp)", "rgba(16,185,129,.13)"],
};

export function StatCard({
  label,
  value,
  unit,
  sub,
  subTone = "muted",
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  sub?: React.ReactNode;
  subTone?: "up" | "down" | "muted";
  icon: LucideIcon;
  tone?: Tone;
}) {
  const [color, bg] = TONES[tone];
  return (
    <div className="animate-fade-in-up rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-4 shadow-card transition-design hover:-translate-y-0.5 hover:shadow-card-lg">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px]" style={{ background: bg, color }}>
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <p className="text-[12px] font-semibold text-[var(--muted-foreground)]">{label}</p>
      <p className="mt-0.5 text-[24px] font-bold leading-tight tracking-tight">
        {value}
        {unit && <span className="ml-1 text-[13px] font-semibold text-[var(--muted-foreground)]">{unit}</span>}
      </p>
      {sub && (
        <p
          className={cn(
            "mt-1.5 text-[11.5px] font-medium",
            subTone === "up" && "text-[var(--status-normal)]",
            subTone === "down" && "text-[var(--status-danger)]",
            subTone === "muted" && "text-[var(--muted-foreground)]",
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
