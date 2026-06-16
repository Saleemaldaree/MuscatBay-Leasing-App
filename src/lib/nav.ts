import {
  LayoutDashboard,
  Home,
  Building2,
  CalendarClock,
  ShoppingBag,
  Footprints,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  short: string;
  href: string;
  icon: LucideIcon;
}

export const nav: NavItem[] = [
  { label: "Dashboard", short: "Home", href: "/", icon: LayoutDashboard },
  { label: "Residential", short: "Resid.", href: "/residential", icon: Home },
  { label: "Commercial", short: "Comm.", href: "/commercial", icon: Building2 },
  { label: "Renewals", short: "Renew", href: "/renewals", icon: CalendarClock },
  { label: "Retail", short: "Retail", href: "/retail", icon: ShoppingBag },
  { label: "Footfall", short: "People", href: "/footfall", icon: Footprints },
];

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
