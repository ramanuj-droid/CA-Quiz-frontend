
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  Mail,
  GraduationCap,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import styles from "./profile.module.scss";

const EXAM_LABELS: Record<string, string> = {
  UPSC: "UPSC",
  SSC: "SSC",
  BANKING: "Banking",
  RAILWAY: "Railway",
  STATE_PSC: "State PSC",
  DEFENCE: "Defence",
  TEACHING: "Teaching",
  OTHER: "Other",
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/website/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !user) return null;

  const initials = user.username
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className={styles.profilePage}>
      <div className={styles.container}>
        <Link href="/website" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className={styles.heading}>
          <span className={styles.eyebrow}>ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage and view your account information.</p>
        </div>

        <section className={styles.profileCard}>
          <div className={styles.profileTop}>
            <div className={styles.avatar}>{initials}</div>

            <div className={styles.userHeading}>
              <h2>{user.username}</h2>
              <p>{user.email}</p>
              <span className={styles.roleBadge}>
                <ShieldCheck size={14} />
                {user.role}
              </span>
            </div>
          </div>

          <div className={styles.divider} />

          <h3 className={styles.sectionTitle}>Account Information</h3>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <UserRound size={19} />
              </div>
              <div>
                <span>Username</span>
                <strong>{user.username}</strong>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <Mail size={19} />
              </div>
              <div>
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <GraduationCap size={19} />
              </div>
              <div>
                <span>Exam Preference</span>
                <strong>
                  {EXAM_LABELS[user.examPreference || "OTHER"] || "Other"}
                </strong>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <ShieldCheck size={19} />
              </div>
              <div>
                <span>Account Status</span>
                <strong className={user.isActive ? styles.active : styles.inactive}>
                  {user.isActive ? "Active" : "Inactive"}
                </strong>
              </div>
            </div>
          </div>

          <div className={styles.accountNote}>
            <CalendarDays size={18} />
            <p>
              Your profile information is linked to your CurrentAffairQuiz
              account.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
