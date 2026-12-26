"use client";

import {
  Inbox,
  Clock,
  CheckCircle,
} from "lucide-react";

import useAdminSupport from "../hooks/useAdminSupport";
import styles from "./SupportKpi.module.scss";

const KPI_CONFIG = [
  {
    id: "total",
    label: "Total Tickets",
    description: "All support requests received",
    icon: Inbox,
    key: "totalTickets" as const,
  },
  {
    id: "open",
    label: "Open Tickets",
    description: "Tickets awaiting resolution",
    icon: Clock,
    key: "openTickets" as const,
  },
  {
    id: "resolved",
    label: "Resolved Tickets",
    description: "Successfully resolved requests",
    icon: CheckCircle,
    key: "resolvedTickets" as const,
  },
];

export default function SupportKpi() {
  const { kpi, kpiLoading, error } = useAdminSupport();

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
                {kpiLoading ? "—" : kpi[item.key]}
              </span>
            </div>

            <div className={styles.kpiDetails}>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        );
      })}

      {!kpiLoading && error && (
        <p role="alert">{error}</p>
      )}
    </section>
  );
}