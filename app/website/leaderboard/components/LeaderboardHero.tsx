"use client";

import { Trophy, Users, ClipboardList, Target } from "lucide-react";
import { useLeaderboardOverview } from "../hooks/useLeaderboard";
import styles from "./LeaderboardHero.module.scss";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export default function LeaderboardHero() {
  const { overview, loading, error, refetch } =
    useLeaderboardOverview();

  const stats = [
    {
      icon: Users,
      value: overview ? formatNumber(overview.totalStudents) : "—",
      label: "Students",
    },
    {
      icon: ClipboardList,
      value: overview
        ? formatNumber(overview.quizzesAttempted)
        : "—",
      label: "Quizzes Attempted",
    },
    {
      icon: Target,
      value: overview ? formatNumber(overview.totalPoints) : "—",
      label: "Total Points",
    },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.heading}>
            <Trophy size={42} className={styles.trophyIcon} />
            <h1>Leaderboard</h1>
          </div>

          <p className={styles.description}>
            Compete with aspirants across India and track your rank.
          </p>

          <div className={styles.stats}>
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className={styles.statCard} key={stat.label}>
                  <div className={styles.statIcon}>
                    <Icon size={29} />
                  </div>

                  <div className={styles.statInfo}>
                    <h3>
                      {loading ? "..." : stat.value}
                    </h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {error && (
            <div role="alert">
              <p>{error}</p>
              <button type="button" onClick={refetch}>
                Try again
              </button>
            </div>
          )}
        </div>

        <div className={styles.illustration}>
          <Trophy size={145} strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}