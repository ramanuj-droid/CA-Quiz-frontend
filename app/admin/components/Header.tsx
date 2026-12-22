
"use client";

import {
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

import {
  ADMIN_PROFILE,
  HEADER_CONFIG,
} from "../constants/header";

import styles from "./Header.module.scss";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({
  onMenuClick,
}: HeaderProps) {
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

        <button
          type="button"
          className={styles.profileButton}
          aria-label="Admin profile"
        >
          <div className={styles.avatar}>
            {ADMIN_PROFILE.initials}
          </div>

          <div className={styles.profileInfo}>
            <h3>{ADMIN_PROFILE.name}</h3>
            <span>{ADMIN_PROFILE.role}</span>
          </div>

          <ChevronDown
            size={19}
            className={styles.chevron}
          />
        </button>
      </div>
    </header>
  );
}
