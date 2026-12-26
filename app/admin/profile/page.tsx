
"use client";

import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  CircleCheck,
  Pencil,
  LockKeyhole,
  Settings,
  RefreshCw,
  GraduationCap,
} from "lucide-react";

import { useProfile } from "@/app/website/profile/hooks/useProfile";

import styles from "./profile.module.scss";

const getInitials = (username: string) =>
  username
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const formatDate = (date: string) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function AdminProfilePage() {
  const { profile, loading, error, refetch } = useProfile();

  if (loading) {
    return (
      <main className={styles.adminProfilePage}>
        <div className={styles.profilePageHeader}>
          <h1>My Profile</h1>
          <p>Loading your account information...</p>
        </div>

        <div className={styles.profileLoading}>
          <RefreshCw
            size={22}
            className={styles.profileLoadingIcon}
          />
          <span>Fetching profile details...</span>
        </div>
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className={styles.adminProfilePage}>
        <div className={styles.profilePageHeader}>
          <h1>My Profile</h1>
          <p>Manage your personal information and account settings.</p>
        </div>

        <div className={styles.profileError}>
          <p>{error || "Profile information is unavailable."}</p>

          <button type="button" onClick={refetch}>
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const isAdmin = profile.role === "ADMIN";
  const isActive = profile.isActive;

  return (
    <main className={styles.adminProfilePage}>
      {/* Page Header */}
      <div className={styles.profilePageHeader}>
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal information and account settings.</p>
        </div>
      </div>

      {/* Profile Overview */}
      <section className={styles.profileOverview}>
        <div className={styles.profileOverviewMain}>
          <div className={styles.profileAvatar}>
            {getInitials(profile.username)}
          </div>

          <div className={styles.profileIdentity}>
            <h2>{profile.username}</h2>
            <p>
              {isAdmin ? "Administrator Account" : "User Account"}
            </p>

            <span
              className={`${styles.profileStatus} ${
                isActive ? "" : styles.inactiveStatus
              }`}
            >
              <CircleCheck size={14} />
              {isActive ? "Active Account" : "Inactive Account"}
            </span>
          </div>
        </div>

        <div className={styles.profileRoleBadge}>
          <ShieldCheck size={17} />
          {profile.role}
        </div>
      </section>

      {/* Personal Information */}
      <section className={styles.profileSection}>
        <div className={styles.profileSectionHeader}>
          <div className={styles.profileSectionTitle}>
            <div className={styles.profileSectionIcon}>
              <UserRound size={20} />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Your basic account information.</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.profileEditButton}
            disabled
          >
            <Pencil size={15} />
            Edit Profile
          </button>
        </div>

        <div className={styles.profileInfoGrid}>
          <div className={styles.profileInfoItem}>
            <label>Full Name</label>

            <div className={styles.profileInfoValue}>
              <UserRound size={17} />
              <span>{profile.username}</span>
            </div>
          </div>

          <div className={styles.profileInfoItem}>
            <label>Email Address</label>

            <div className={styles.profileInfoValue}>
              <Mail size={17} />
              <span>{profile.email}</span>
            </div>
          </div>

          <div className={styles.profileInfoItem}>
            <label>Account Role</label>

            <div className={styles.profileInfoValue}>
              <ShieldCheck size={17} />
              <span>
                {isAdmin ? "Administrator" : "User"}
              </span>
            </div>
          </div>

          <div className={styles.profileInfoItem}>
            <label>Account Status</label>

            <div className={styles.profileInfoValue}>
              <CircleCheck size={17} />
              <span
                className={
                  isActive ? styles.activeText : styles.inactiveText
                }
              >
                {isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Account Details */}
      <section className={styles.profileSection}>
        <div className={styles.profileSectionHeader}>
          <div className={styles.profileSectionTitle}>
            <div className={styles.profileSectionIcon}>
              <Settings size={20} />
            </div>

            <div>
              <h2>Account Details</h2>
              <p>Information related to your account.</p>
            </div>
          </div>
        </div>

        <div className={styles.profileInfoGrid}>
          <div className={styles.profileInfoItem}>
            <label>Account Type</label>

            <div className={styles.profileInfoValue}>
              <ShieldCheck size={17} />
              <span>{profile.role}</span>
            </div>
          </div>

          <div className={styles.profileInfoItem}>
            <label>Member Since</label>

            <div className={styles.profileInfoValue}>
              <CalendarDays size={17} />
              <span>{formatDate(profile.createdAt)}</span>
            </div>
          </div>

          <div className={styles.profileInfoItem}>
            <label>Last Profile Update</label>

            <div className={styles.profileInfoValue}>
              <CalendarDays size={17} />
              <span>{formatDate(profile.updatedAt)}</span>
            </div>
          </div>

          {!isAdmin && (
            <div className={styles.profileInfoItem}>
              <label>Exam Preference</label>

              <div className={styles.profileInfoValue}>
                <GraduationCap size={17} />
                <span>
                  {profile.examPreference?.replace(/_/g, " ") || "OTHER"}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Security */}
      <section className={styles.profileSection}>
        <div className={styles.profileSectionHeader}>
          <div className={styles.profileSectionTitle}>
            <div className={styles.profileSectionIcon}>
              <LockKeyhole size={20} />
            </div>

            <div>
              <h2>Security & Account</h2>
              <p>Manage your account security.</p>
            </div>
          </div>
        </div>

        <div className={styles.securityItem}>
          <div className={styles.securityItemInfo}>
            <div className={styles.securityIcon}>
              <LockKeyhole size={19} />
            </div>

            <div>
              <h3>Password</h3>
              <p>Keep your administrator account secure.</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.securityButton}
            disabled
          >
            Change Password
          </button>
        </div>
      </section>
    </main>
  );
}
