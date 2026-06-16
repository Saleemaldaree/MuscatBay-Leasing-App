"use client";

import { usePathname } from "next/navigation";
import { Menu, PanelLeft, Search, Bell } from "lucide-react";
import { nav, isActive } from "@/lib/nav";
import { cn, iconBtn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function Topbar({
  onToggleCollapse,
  onOpenMobile,
}: {
  onToggleCollapse: () => void;
  onOpenMobile: () => void;
}) {
  const pathname = usePathname();
  const current = nav.find((n) => isActive(pathname, n.href));

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[var(--border)] bg-[var(--background)]/80 header-blur">
      <div className="flex h-16 items-center gap-3 px-3 sm:px-5 lg:px-8">
        <button onClick={onOpenMobile} aria-label="Open menu" className={cn(iconBtn, "lg:hidden")}>
          <Menu className="h-[18px] w-[18px]" />
        </button>
        <button
          onClick={onToggleCollapse}
          aria-label="Collapse sidebar"
          className={cn(iconBtn, "hidden lg:inline-flex")}
        >
          <PanelLeft className="h-[18px] w-[18px]" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-[15px] font-semibold leading-tight">
            {current?.label ?? "Dashboard"}
          </h1>
          <p className="hidden text-[11px] text-[var(--muted-foreground)] sm:block">
            Muscat Bay · Leasing workspace
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden h-9 w-56 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] px-3 md:flex">
            <Search className="h-4 w-4 text-[var(--muted-foreground)]" />
            <input
              placeholder="Search…"
              aria-label="Search"
              className="w-full bg-transparent text-[13px] text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]"
            />
          </div>
          <button aria-label="Notifications" className={cn(iconBtn, "relative")}>
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--status-danger)] animate-pulse-dot" />
          </button>
          <ThemeToggle />
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[12px] font-semibold text-white">
            LA
          </div>
        </div>
      </div>
    </header>
  );
}
