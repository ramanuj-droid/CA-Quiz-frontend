
export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: "LayoutDashboard",
  },
  {
    label: "Users",
    href: "/admin/users",
    icon: "Users",
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: "ChartNoAxesColumnIncreasing",
  },
  {
    label: "Support",
    href: "/admin/support",
    icon: "MessageSquare",
  },
  {
    label: "Brand Website",
    href: "/admin/cms",
    icon: "MessageSquare",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: "Settings",
  },
];
