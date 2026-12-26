
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Newspaper,
  Flame,
  UserRound,
  ChevronDown,
  LogOut,
  CircleUserRound,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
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
  const router = useRouter();

  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
      router.push("/website/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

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
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${styles.navLink} ${
                  isActive ? styles.active : ""
                }`}
              >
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

          {/* Profile */}
          {!isLoading && isAuthenticated && user ? (
            <div className={styles.profileWrapper}>
              <button
                type="button"
                className={styles.profileButton}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="Open profile menu"
                aria-expanded={dropdownOpen}
              >
                <UserRound size={23} strokeWidth={2.2} />
                <ChevronDown size={15} />
              </button>

              {dropdownOpen && (
                <div className={styles.profileDropdown}>
                  <div className={styles.dropdownUser}>
                    <strong>{user.username}</strong>
                    <span>{user.email}</span>
                  </div>

                  <div className={styles.dropdownDivider} />

                  <Link
                    href="/profile"
                    className={styles.dropdownItem}
                    onClick={() => setDropdownOpen(false)}
                  >
                    <CircleUserRound size={18} />
                    <span>My Profile</span>
                  </Link>

                  <button
                    type="button"
                    className={`${styles.dropdownItem} ${styles.logoutItem}`}
                    onClick={handleLogout}
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : !isLoading ? (
            <Link
              href="/website/login"
              className={styles.profileButton}
              aria-label="Login"
            >
              <UserRound size={24} strokeWidth={2.2} />
            </Link>
          ) : null}
        </div>

      </div>
    </header>
  );
}
