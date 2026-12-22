
import { Trophy, Users, ClipboardList, Target } from "lucide-react";
import styles from "./LeaderboardHero.module.scss";

const STATS = [
  {
    icon: Users,
    value: "1,25,360",
    label: "Students",
  },
  {
    icon: ClipboardList,
    value: "5,68,430",
    label: "Quizzes Attempted",
  },
  {
    icon: Target,
    value: "42.3M",
    label: "Total Points",
  },
];

export default function LeaderboardHero() {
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
            {STATS.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className={styles.statCard} key={stat.label}>
                  <div className={styles.statIcon}>
                    <Icon size={29} />
                  </div>

                  <div className={styles.statInfo}>
                    <h3>{stat.value}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.illustration}>
          <Trophy size={145} strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
