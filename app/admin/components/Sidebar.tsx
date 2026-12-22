
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  ChartNoAxesColumnIncreasing,
  MessageSquare,
  Settings,
} from "lucide-react";

import { SIDEBAR_ITEMS } from "../constants/sidebar";
import styles from "./Sidebar.module.scss";

const ICONS = {
  LayoutDashboard,
  Users,
  ChartNoAxesColumnIncreasing,
  MessageSquare,
  Settings,
};

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/admin" className={styles.brand}>
        <div className={styles.logo}>
          <BookOpen size={34} strokeWidth={2.2} />
        </div>

        <div className={styles.brandText}>
          <h2>CurrentAffairQuiz.com</h2>
          <span>Admin Panel</span>
        </div>
      </Link>

      <nav className={styles.navigation}>
        {SIDEBAR_ITEMS.map((item) => {
          const Icon =
            ICONS[item.icon as keyof typeof ICONS];

          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${
                isActive ? styles.active : ""
              }`}
            >
              <Icon size={25} strokeWidth={2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebarDecoration}>
        <div />
        <div />
      </div>
    </aside>
  );
}
