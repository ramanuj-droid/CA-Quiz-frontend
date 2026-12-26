"use client";

import { useState } from "react";

import { useProfile } from "../hooks/useProfile";
import type { UserProfile } from "../service/profile.service";

import styles from "./ProfileInfo.module.scss";

const EXAM_OPTIONS: {
  value: UserProfile["examPreference"];
  label: string;
}[] = [
  { value: "UPSC", label: "UPSC" },
  { value: "SSC", label: "SSC" },
  { value: "BANKING", label: "Banking" },
  { value: "RAILWAY", label: "Railway" },
  { value: "STATE_PSC", label: "State PSC" },
  { value: "DEFENCE", label: "Defence" },
  { value: "TEACHING", label: "Teaching" },
  { value: "OTHER", label: "Other" },
];

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

const formatExam = (exam: string) => {
  return (
    EXAM_OPTIONS.find((option) => option.value === exam)?.label || exam
  );
};

export default function ProfileInfo() {
  const {
    profile,
    loading,
    updating,
    error,
    updateProfile,
  } = useProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState("");
  const [examPreference, setExamPreference] =
    useState<UserProfile["examPreference"]>("OTHER");
  const [successMessage, setSuccessMessage] = useState("");

  const handleEdit = () => {
    if (!profile) return;

    setUsername(profile.username);
    setExamPreference(profile.examPreference);
    setSuccessMessage("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setSuccessMessage("");
  };

  const handleSave = async () => {
    setSuccessMessage("");

    const updatedProfile = await updateProfile({
      username: username.trim(),
      examPreference,
    });

    if (updatedProfile) {
      setIsEditing(false);
      setSuccessMessage("Profile updated successfully.");
    }
  };

  if (loading) {
    return (
      <section className={styles.profileSection}>
        <div className={styles.profileHeader}>
          <div>
            <span className={styles.eyebrow}>ACCOUNT SETTINGS</span>
            <h1>My Profile</h1>
            <p>Loading your profile information...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!profile) {
    return (
      <section className={styles.profileSection}>
        <div className={styles.profileHeader}>
          <div>
            <span className={styles.eyebrow}>ACCOUNT SETTINGS</span>
            <h1>My Profile</h1>
            <p>Unable to load your profile.</p>
          </div>
        </div>

        {error && <p role="alert">{error}</p>}
      </section>
    );
  }

  const isActive = profile.isActive;

  return (
    <section className={styles.profileSection}>
      <div className={styles.profileHeader}>
        <div>
          <span className={styles.eyebrow}>ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        <div className={styles.statusBadge}>
          <span className={styles.statusDot} />
          {isActive ? "Active Account" : "Inactive Account"}
        </div>
      </div>

      <div className={styles.profileCard}>
        <div className={styles.coverArea}>
          <div className={styles.coverPattern} />
        </div>

        <div className={styles.profileContent}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatar}>
              {profile.username.charAt(0).toUpperCase()}
            </div>
          </div>

          <div className={styles.userHeading}>
            <div>
              <h2>{profile.username}</h2>
              <span className={styles.roleBadge}>
                {profile.role === "ADMIN" ? "Administrator" : "Aspirant"}
              </span>
            </div>

            {!isEditing && (
              <button
                className={styles.editButton}
                type="button"
                onClick={handleEdit}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                </svg>
                Edit Profile
              </button>
            )}
          </div>

          <div className={styles.divider} />

          {isEditing ? (
            <div className={styles.detailsGrid}>
              <div className={styles.detailItem}>
                <div>
                  <label htmlFor="profile-username">Username</label>
                  <input
                    id="profile-username"
                    type="text"
                    value={username}
                    minLength={3}
                    maxLength={30}
                    onChange={(event) => setUsername(event.target.value)}
                    disabled={updating}
                  />
                </div>
              </div>

              <div className={styles.detailItem}>
                <div>
                  <label htmlFor="profile-exam">Preferred Exam</label>
                  <select
                    id="profile-exam"
                    value={examPreference}
                    onChange={(event) =>
                      setExamPreference(
                        event.target.value as UserProfile["examPreference"]
                      )
                    }
                    disabled={updating}
                  >
                    {EXAM_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div>
                  <span>Email Address</span>
                  <p>{profile.email}</p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div>
                  <span>Member Since</span>
                  <p>{formatDate(profile.createdAt)}</p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div>
                  <span>Account Status</span>
                  <p className={isActive ? styles.activeText : ""}>
                    {isActive ? "Verified & Active" : "Inactive"}
                  </p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div>
                  <span>Account Role</span>
                  <p>{profile.role}</p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  className={styles.editButton}
                  onClick={handleSave}
                  disabled={
                    updating ||
                    username.trim().length < 3 ||
                    username.trim().length > 30
                  }
                >
                  {updating ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  className={styles.editButton}
                  onClick={handleCancel}
                  disabled={updating}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.detailsGrid}>
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                <div>
                  <span>Email Address</span>
                  <p>{profile.email}</p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3v18M3 12h18" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                </div>
                <div>
                  <span>Preferred Exam</span>
                  <p>{formatExam(profile.examPreference)}</p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </div>
                <div>
                  <span>Member Since</span>
                  <p>{formatDate(profile.createdAt)}</p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <span>Account Status</span>
                  <p className={isActive ? styles.activeText : ""}>
                    {isActive ? "Verified & Active" : "Inactive"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {error && <p role="alert">{error}</p>}
          {successMessage && <p role="status">{successMessage}</p>}
        </div>
      </div>

      <div className={styles.infoNote}>
        <div className={styles.noteIcon}>i</div>
        <p>
          Your profile information helps us personalize your
          CurrentAffairQuiz learning experience.
        </p>
      </div>
    </section>
  );
}
