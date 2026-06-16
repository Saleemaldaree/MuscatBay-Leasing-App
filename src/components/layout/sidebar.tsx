"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { nav, isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            title={collapsed ? item.label : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-[13px] font-medium transition-design",
              active
                ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-active)]"
                : "text-[var(--sidebar-foreground)] hover:bg-white/5 hover:text-white",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            <Icon
              className="h-5 w-5 shrink-0"
              style={{ color: active ? "var(--secondary)" : undefined }}
              aria-hidden
            />
            <span className={cn("truncate", collapsed && "lg:hidden")}>{item.label}</span>
            {active && (
              <span
                className={cn("ml-auto h-1.5 w-1.5 rounded-full bg-[var(--secondary)]", collapsed && "lg:hidden")}
                aria-hidden
              />
            )}
          </Link>
        );
      })}
    </>
  );
}

function SidebarInner({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <>
      <div
        className={cn(
          "flex h-16 items-center border-b border-[var(--sidebar-border)] px-4",
          collapsed && "lg:justify-center lg:px-0",
        )}
      >
        <Logo collapsed={collapsed} variant="sidebar" />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        <NavList collapsed={collapsed} onNavigate={onNavigate} />
      </nav>
      <div
        className={cn(
          "border-t border-[var(--sidebar-border)] p-4 text-[11px] text-[var(--sidebar-foreground)] opacity-60",
          collapsed && "lg:hidden",
        )}
      >
        Leasing workspace · v1.0
      </div>
    </>
  );
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onClose,
}: {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Desktop rail */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden flex-col bg-[var(--sidebar)] transition-[width] duration-300 ease-[cubic-bezier(.4,0,.2,1)] lg:flex",
          collapsed ? "w-[72px]" : "w-[220px]",
        )}
        style={{ borderRight: "1px solid var(--sidebar-border)" }}
      >
        <SidebarInner collapsed={collapsed} />
      </aside>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity duration-300",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-[264px] flex-col bg-[var(--sidebar)] transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)]",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
          style={{ borderRight: "1px solid var(--sidebar-border)" }}
        >
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="absolute right-3 top-3 text-[var(--sidebar-foreground)] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <SidebarInner collapsed={false} onNavigate={onClose} />
        </aside>
      </div>
    </>
  );
}
