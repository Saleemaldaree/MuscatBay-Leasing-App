import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  collapsed = false,
  variant = "sidebar",
}: {
  collapsed?: boolean;
  variant?: "sidebar" | "plain";
}) {
  const onDark = variant === "sidebar";
  return (
    <div className="flex items-center gap-2.5 overflow-hidden">
      <Image
        src="/mb-logo.png"
        alt="Muscat Bay"
        width={36}
        height={36}
        priority
        className="h-9 w-9 rounded-[8px] shrink-0"
      />
      <div className={cn("flex flex-col leading-tight", collapsed && "lg:hidden")}>
        <span
          className={cn(
            "text-[15px] font-bold tracking-tight whitespace-nowrap",
            onDark ? "text-white" : "text-[var(--primary)] dark:text-white",
          )}
        >
          Muscat Bay
        </span>
        <span
          className={cn(
            "text-[11px] font-medium -mt-0.5 whitespace-nowrap",
            onDark ? "text-[var(--secondary)]" : "text-[var(--muted-foreground)]",
          )}
        >
          Leasing
        </span>
      </div>
    </div>
  );
}
