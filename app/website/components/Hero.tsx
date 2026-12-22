
import Image from "next/image";
import {
  CalendarDays,
  Layers3,
  Users,
  Zap,
} from "lucide-react";

import heroImage from "@/app/website/assets/hero.png";
import styles from "./Hero.module.scss";

const STATS = [
  {
    icon: CalendarDays,
    title: "Daily Quiz",
  },
  {
    icon: Layers3,
    title: "10+ Exams",
    subtitle: "Covered",
  },
  {
    icon: Users,
    title: "50K+",
    subtitle: "Students",
  },
  {
    icon: Zap,
    title: "Updated",
    subtitle: "Everyday",
  },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>

        {/* Left Content */}
        <div className={styles.content}>

          <div className={styles.badge}>
            <span>🇮🇳</span>
            Made for Indian Students
          </div>

          <h1>
            Test Your Current
            <br />
             Affairs
            <span className={styles.highlight}>
              {" "}Knowledge
            </span>
          </h1>

          <p className={styles.description}>
            Daily, Exam-wise and Topic-wise current affairs
            quizzes for all major Indian competitive exams.
          </p>

          {/* Statistics */}
          <div className={styles.stats}>
            {STATS.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className={styles.stat} key={stat.title}>
                  <Icon size={32} strokeWidth={1.9} />

                  <div>
                    <strong>{stat.title}</strong>

                    {stat.subtitle && (
                      <span>{stat.subtitle}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Image */}
        <div className={styles.visual}>
          <Image
            src={heroImage}
            alt="Indian Parliament and current affairs illustration"
            fill
            priority
            quality={95}
            sizes="(max-width: 768px) 100vw, 55vw"
            className={styles.image}
          />
        </div>

      </div>
    </section>
  );
}