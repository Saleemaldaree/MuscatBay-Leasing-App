"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-6 border-t border-[var(--border)] bg-[var(--card)]/95 header-blur lg:hidden"
      aria-label="Primary"
    >
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-design",
              active
                ? "text-[var(--primary)] dark:text-[var(--secondary)]"
                : "text-[var(--muted-foreground)]",
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
            {item.short}
          </Link>
        );
      })}
    </nav>
  );
}
