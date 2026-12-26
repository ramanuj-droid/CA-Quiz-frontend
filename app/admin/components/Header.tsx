
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Menu,
  LogOut,
  UserRound,
} from "lucide-react";

import { HEADER_CONFIG } from "../constants/header";
import { useAuth } from "@/app/context/AuthContext";

import styles from "./Header.module.scss";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const username = user?.username || "Admin";

  const initials = username
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      router.replace("/website/login");
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={25} strokeWidth={2.2} />
        </button>
      </div>

      <div className={styles.rightSection}>
        {HEADER_CONFIG.showNotifications && (
          <button
            type="button"
            className={styles.notificationButton}
            aria-label="Notifications"
          >
            <Bell size={23} strokeWidth={2} />

            {HEADER_CONFIG.notificationCount > 0 && (
              <span className={styles.notificationDot} />
            )}
          </button>
        )}

        <div className={styles.divider} />

        <div className={styles.profileWrapper}>
          <button
            type="button"
            className={styles.profileButton}
            aria-label="Admin profile menu"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <div className={styles.avatar}>
              {initials}
            </div>

            <div className={styles.profileInfo}>
              <h3>{username}</h3>
              <span>{user?.role || "ADMIN"}</span>
            </div>

            <ChevronDown
              size={19}
              className={styles.chevron}
            />
          </button>

          {dropdownOpen && (
            <div className={styles.profileDropdown}>
              <div className={styles.dropdownUser}>
                <strong>{username}</strong>
                <span>{user?.email}</span>
              </div>

              <div className={styles.dropdownDivider} />

              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => {
                  setDropdownOpen(false);
                  router.push("/profile");
                }}
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                type="button"
                className={`${styles.dropdownItem} ${styles.logoutItem}`}
                onClick={handleLogout}
                disabled={loggingOut}
              >
                <LogOut size={17} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
