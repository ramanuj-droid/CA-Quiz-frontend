
"use client";

import {
  Users,
  BookOpen,
  Headset,
  Zap,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import styles from "./DashboardKPI.module.scss";

interface KPIItem {
  title: string;
  value: string;
  change: string;
  description: string;
  trend: "up" | "down";
  icon: React.ElementType;
  color: "purple" | "blue" | "pink" | "orange";
}

const KPI_DATA: KPIItem[] = [
  {
    title: "Users",
    value: "1,248",
    change: "+12.4%",
    description: "from last 30 days",
    trend: "up",
    icon: Users,
    color: "purple",
  },
  {
    title: "Quizzes Generated",
    value: "3,960",
    change: "+18.7%",
    description: "from last 30 days",
    trend: "up",
    icon: BookOpen,
    color: "blue",
  },
  {
    title: "Support Tickets",
    value: "26",
    change: "-13.3%",
    description: "from last 30 days",
    trend: "down",
    icon: Headset,
    color: "pink",
  },
  {
    title: "Active Users",
    value: "438",
    change: "+9.6%",
    description: "from last 30 days",
    trend: "up",
    icon: Zap,
    color: "orange",
  },
];

export default function DashboardKPI() {
  return (
    <section className={styles.kpiGrid}>
      {KPI_DATA.map((item) => {
        const Icon = item.icon;
        const TrendIcon =
          item.trend === "up" ? TrendingUp : TrendingDown;

        return (
          <article
            key={item.title}
            className={`${styles.kpiCard} ${styles[item.color]}`}
          >
            <div className={styles.kpiTop}>
              <div className={styles.iconWrapper}>
                <Icon size={25} strokeWidth={2.2} />
              </div>

              <div className={styles.kpiInformation}>
                <h3>{item.title}</h3>
                <h2>{item.value}</h2>
              </div>
            </div>

            <div className={styles.kpiBottom}>
              <div
                className={`${styles.kpiChange} ${
                  item.trend === "up"
                    ? styles.positive
                    : styles.negative
                }`}
              >
                <TrendIcon size={17} strokeWidth={2.5} />
                <span>{item.change}</span>
              </div>

              <span className={styles.kpiDescription}>
                {item.description}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
