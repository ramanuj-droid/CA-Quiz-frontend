
import Link from "next/link";
import { ArrowRight, Play,} from "lucide-react";

import {
  ABOUT_STATS,
  ABOUT_PRINCIPLES,
  ABOUT_VALUES,
  ABOUT_VALUES_ICON,
  ABOUT_VALUES_CARD_ICON,
} from "../constants/about";

import styles from "./AboutHero.module.scss";

export default function AboutHero() {
  return (
    <section className={styles.aboutHero}>
      <div className={styles.container}>
        {/* Hero content */}
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>About Us</span>

            <h1>
              Empowering Aspirants
              <br />
              with <span>Current Affairs</span>
            </h1>

            <p>
              CurrentAffairQuiz.com is a learning and practice
              platform that helps competitive exam aspirants stay
              updated, practice quizzes, and compete with
              like-minded learners across India.
            </p>

            <div className={styles.actions}>
              <Link href="/practice" className={styles.primaryButton}>
                <Play size={18} fill="currentColor" />
                Start Practicing
              </Link>

              <a href="#our-mission" className={styles.secondaryButton}>
                Our Mission
                <ArrowRight size={19} />
              </a>
            </div>
          </div>

          <div className={styles.heroImage}>
            <img
              src="/images/about.png"
              alt="Student preparing for competitive exams"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className={styles.stats}>
          {ABOUT_STATS.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className={styles.statItem} key={stat.label}>
                <div
                  className={`${styles.statIcon} ${
                    stat.color === "orange" ? styles.orange : ""
                  }`}
                >
                  <Icon size={34} />
                </div>

                <div>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mission, Vision and Values */}
        <div className={styles.principles} id="our-mission">
          {ABOUT_PRINCIPLES.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={`${styles.principleCard} ${
                  item.color === "orange" ? styles.visionCard : ""
                }`}
                key={item.title}
              >
                <div className={styles.principleIcon}>
                  <Icon size={37} />
                </div>

                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}

          <article className={`${styles.principleCard} ${styles.valuesCard}`}>
            <div className={styles.principleIcon}>
              {(() => {
                const Icon = ABOUT_VALUES_CARD_ICON;
                return <Icon size={37} />;
              })()}
            </div>

            <div className={styles.valuesContent}>
              <h2>Our Values</h2>

              <ul>
                {ABOUT_VALUES.map((value) => {
                  const Icon = ABOUT_VALUES_ICON;

                  return (
                    <li key={value.title}>
                      <Icon size={17} />
                      <p>
                        <strong>{value.title}</strong>
                        {" – "}
                        {value.description}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
