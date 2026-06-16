import { cn } from "@/lib/utils";

export function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] shadow-card transition-design hover:shadow-card-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ChartCard({
  title,
  tag,
  action,
  children,
  className,
}: {
  title: string;
  tag?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Panel className={cn("p-4 sm:p-5", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <h3 className="text-[14.5px] font-semibold">{title}</h3>
        {tag && (
          <span className="rounded-[var(--radius-sm)] bg-[var(--muted)] px-2 py-0.5 text-[11px] font-semibold text-[var(--muted-foreground)]">
            {tag}
          </span>
        )}
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </Panel>
  );
}
