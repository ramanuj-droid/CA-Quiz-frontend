
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Newspaper,
  Home,
  Flame,
  UserRound,
} from "lucide-react";

import styles from "./Header.module.scss";

const NAV_LINKS = [
  { label: "Home", href: "/website" },
  { label: "Practice", href: "/website/practice" },
  { label: "Daily CA", href: "/website/dailyCA" },
  { label: "Leaderboard", href: "/website/leaderboard" },
  { label: "About", href: "/website/about" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Newspaper size={36} strokeWidth={2.3} />
          </div>

          <div className={styles.logoContent}>
            <h1>
              CurrentAffair<span>Quiz</span>.com
            </h1>

            <p>Daily Current Affairs · Quiz · Practice</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className={styles.navigation}>
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${styles.navLink} ${
                  isActive ? styles.active : ""
                }`}
              >
                {Icon && (
                  <Icon size={19} strokeWidth={2.5} />
                )}

                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className={styles.actions}>
          <div className={styles.streak}>
            <Flame
              size={19}
              fill="#ff8a26"
              color="#ff8a26"
            />

            <span>7 Day Streak</span>
          </div>

          <Link
            href="/login"
            className={styles.profileButton}
            aria-label="Login or view profile"
          >
            <UserRound size={24} strokeWidth={2.2} />
          </Link>
        </div>

      </div>
    </header>
  );
}