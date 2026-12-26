
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  ChartNoAxesColumnIncreasing,
  Headset,
  PanelsTopLeft,
  CircleUserRound,
  Settings,
} from "lucide-react";

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    label: "Support",
    href: "/admin/support",
    icon: Headset,
  },
  {
    label: "Brand Website",
    href: "/admin/cms",
    icon: PanelsTopLeft,
  },
  {
    label: "Profile",
    href: "/admin/profile",
    icon: CircleUserRound,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];
