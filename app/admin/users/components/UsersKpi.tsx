
"use client";

import {
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

import useAdminUsers from "../hooks/useAdminUsers";
import styles from "./UsersKpi.module.scss";

const KPI_CONFIG = [
  {
    id: "total",
    label: "Total Users",
    description: "Total registered accounts",
    icon: Users,
    key: "totalUsers",
  },
  {
    id: "active",
    label: "Active Users",
    description: "Currently active accounts",
    icon: UserCheck,
    key: "activeUsers",
  },
  {
    id: "inactive",
    label: "Inactive Users",
    description: "Inactive accounts",
    icon: UserX,
    key: "inactiveUsers",
  },
] as const;

export default function UsersKpi() {
  const { kpi, kpiLoading } = useAdminUsers();

  return (
    <section className={styles.kpiGrid}>
      {KPI_CONFIG.map((item) => {
        const Icon = item.icon;

        return (
          <article className={styles.kpiCard} key={item.id}>
            <div className={styles.kpiTop}>
              <div className={styles.kpiIcon}>
                <Icon size={23} strokeWidth={2} />
              </div>

              <span className={styles.kpiValue}>
                {kpiLoading ? "..." : kpi[item.key].toLocaleString("en-IN")}
              </span>
            </div>

            <div className={styles.kpiDetails}>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
