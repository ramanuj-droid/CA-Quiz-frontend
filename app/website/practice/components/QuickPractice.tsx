
import Link from "next/link";
import {
  Zap,
  CalendarDays,
  Flame,
  Target,
  Play,
} from "lucide-react";
import styles from "./QuickPractice.module.scss";

const QUICK_SETS = [
  {
    title: "Today's Current Affairs",
    description: "10 Questions · Mixed Topics",
    questions: 10,
    slug: "daily",
    icon: CalendarDays,
    color: "purple",
  },
  {
    title: "This Week's Highlights",
    description: "20 Questions · Mixed Topics",
    questions: 20,
    slug: "weekly",
    icon: Flame,
    color: "orange",
  },
  {
    title: "Monthly Revision",
    description: "50 Questions · Mixed Topics",
    questions: 50,
    slug: "monthly",
    icon: Target,
    color: "blue",
  },
];

export default function QuickPractice() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <Zap />
          <h2>Quick Practice</h2>
        </div>

        <p className={styles.subtitle}>
          Start instantly with curated practice sets.
        </p>

        <div className={styles.quizList}>
          {QUICK_SETS.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href={`/practice/quick/${item.slug}`}
                key={item.slug}
                className={styles.quizCard}
              >
                <div
                  className={`${styles.quizIcon} ${styles[item.color]}`}
                >
                  <Icon />
                </div>

                <div className={styles.quizInfo}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div className={styles.playButton}>
                  <Play fill="currentColor" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
