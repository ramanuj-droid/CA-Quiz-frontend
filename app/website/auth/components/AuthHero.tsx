
import {
  BookOpen,
  Target,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import styles from "./AuthHero.module.scss";

const BENEFITS = [
  {
    icon: Target,
    title: "Topic-wise Quizzes",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Exam-wise Leaderboards",
  },
  {
    icon: BookOpen,
    title: "Daily Current Affairs",
  },
];

export default function AuthHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        {/* Brand */}
        <div className={styles.brand}>
          <BookOpen size={38} strokeWidth={2.5} />
          <span>CurrentAffairQuiz.com</span>
        </div>

        {/* Main Heading */}
        <div className={styles.heading}>
          <h1>
            Practice, Learn &
            <br />
            Compete in
            <br />
            <span>Current Affairs</span>
          </h1>

          <div className={styles.underline} />

          <p>
            Daily updates, quizzes and leaderboards for every
            competitive exam aspirant.
          </p>
        </div>

        {/* Platform Benefits */}
        <div className={styles.benefits}>
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className={styles.benefit} key={benefit.title}>
                <div className={styles.benefitIcon}>
                  <Icon size={27} />
                </div>

                <h3>{benefit.title}</h3>
              </div>
            );
          })}
        </div>

        {/* Decorative Exam Books */}
        <div className={styles.books}>
          <div className={styles.book}>UPSC</div>
          <div className={styles.book}>SSC</div>
          <div className={styles.book}>Banking</div>
          <div className={styles.book}>Railway</div>
        </div>
      </div>
    </section>
  );
}
