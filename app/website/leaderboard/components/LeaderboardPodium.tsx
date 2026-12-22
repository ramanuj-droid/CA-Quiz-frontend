
"use client";

import { useState } from "react";
import { CalendarDays, TrendingUp } from "lucide-react";
import styles from "./LeaderboardPodium.module.scss";

const TOP_STUDENTS = [
  {
    rank: 2,
    name: "Priya Sharma",
    points: "980",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    rank: 1,
    name: "Rahul Verma",
    points: "1,050",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    rank: 3,
    name: "Aman Raj",
    points: "870",
    avatar: "https://i.pravatar.cc/100?img=13",
  },
];

interface LeaderboardPodiumProps {
  exam: string;
}

export default function LeaderboardPodium({
  exam,
}: LeaderboardPodiumProps) {
  const [period, setPeriod] = useState("weekly");

  const periods = [
    { id: "weekly", label: "Weekly" },
    { id: "monthly", label: "Monthly" },
    { id: "all-time", label: "All-time" },
  ];

  return (
    <section className={styles.wrapper}>
      <div className={styles.periodTabs}>
        {periods.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              period === item.id ? styles.active : styles.periodButton
            }
            onClick={() => setPeriod(item.id)}
            aria-pressed={period === item.id}
          >
            <CalendarDays size={17} />
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.podium}>
        {TOP_STUDENTS.map((student) => (
          <div
            key={student.rank}
            className={`${styles.student} ${
              student.rank === 1 ? styles.first : ""
            }`}
          >
            <div className={styles.avatarWrapper}>
              <span className={styles.crown}>
                {student.rank === 1 ? "👑" : student.rank === 2 ? "♛" : "♛"}
              </span>

              <img src={student.avatar} alt={student.name} />

              <span className={styles.rank}>{student.rank}</span>
            </div>

            <h3>{student.name}</h3>
            <p>
              {student.points} <span>pts</span>
            </p>
          </div>
        ))}
      </div>

      <div className={styles.myRank}>
        <div className={styles.userAvatar}>R</div>

        <div className={styles.rankInfo}>
          <span>Your Rank</span>
          <strong>#124</strong>
        </div>

        <div className={styles.points}>
          <strong>420</strong>
          <span>pts</span>
        </div>

        <div className={styles.improvement}>
          <TrendingUp size={15} />
          <strong>+18</strong>
          <span>vs last week</span>
        </div>
      </div>
    </section>
  );
}
