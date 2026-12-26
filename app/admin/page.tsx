
"use client";

import DashboardKPI from "./components/DashboardKPI";
import UserGrowth from "./components/UserGrowth";

import styles from "./dashboard.module.scss";

export default function AdminDashboardPage() {
  return (
    <main className={styles.dashboardPage}>
      <div className={styles.dashboardHeader}>
        <h1>Dashboard</h1>
        <p>
          Overview of your platform’s performance, users and activity.
        </p>
      </div>

      {/* KPI Cards */}
      <DashboardKPI />

      {/* User Growth Chart */}
      <UserGrowth />
    </main>
  );
}
