
"use client";

import { useState } from "react";

import ProfileInfo from "./components/ProfileInfo";
import AccountOverview from "./components/AccountOverview";
import QuizHistory from "./components/QuizHistory";

import "./profile.scss";

type ProfileTab = "profile" | "overview" | "history";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");

  return (
    <main className="profile-page">
      <div className="profile-container">
        <aside className="profile-sidebar">
          <div className="sidebar-user">
            <div className="sidebar-avatar">R</div>
            <h3>Ritvik Kumar</h3>
            <span>Aspirant</span>
          </div>

          <nav className="profile-navigation">
            <button
              type="button"
              className={activeTab === "profile" ? "active" : ""}
              onClick={() => setActiveTab("profile")}
            >
              <span>♙</span>
              Profile
            </button>

            <button
              type="button"
              className={activeTab === "overview" ? "active" : ""}
              onClick={() => setActiveTab("overview")}
            >
              <span>▦</span>
              Account Overview
            </button>

            <button
              type="button"
              className={activeTab === "history" ? "active" : ""}
              onClick={() => setActiveTab("history")}
            >
              <span>▤</span>
              Quiz History
            </button>
          </nav>
        </aside>

        <div className="profile-main">
          {activeTab === "profile" && <ProfileInfo />}
          {activeTab === "overview" && <AccountOverview />}
          {activeTab === "history" && <QuizHistory />}
        </div>
      </div>
    </main>
  );
}
