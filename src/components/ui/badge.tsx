import { cn } from "@/lib/utils";

export type BadgeTone = "ok" | "danger" | "warn" | "info" | "accent" | "neutral";

const TONES: Record<BadgeTone, string> = {
  ok: "bg-[rgba(34,197,94,.14)] text-[var(--status-normal)]",
  danger: "bg-[rgba(239,68,68,.14)] text-[var(--status-danger)]",
  warn: "bg-[rgba(245,158,11,.16)] text-[var(--status-warning)]",
  info: "bg-[rgba(59,130,246,.14)] text-[var(--status-info)]",
  accent: "bg-[rgba(161,209,213,.22)] text-[var(--secondary-active)]",
  neutral: "bg-[var(--muted)] text-[var(--muted-foreground)]",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
