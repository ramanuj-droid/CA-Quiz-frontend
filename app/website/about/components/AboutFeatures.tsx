
import {
  BookOpen,
  Target,
  ChartNoAxesColumnIncreasing,
  CalendarDays,
  Users,
} from "lucide-react";

import { ABOUT_FEATURES } from "../constants/about";
import styles from "./AboutFeatures.module.scss";

const FEATURE_ICONS = {
  BookOpen,
  Target,
  ChartNoAxesColumnIncreasing,
  CalendarDays,
  Users,
};

export default function AboutFeatures() {
  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>
        {/* Illustration */}
        <div className={styles.illustration}>
          <img
            src="/images/learn.png"
            alt="Learning resources and exam preparation"
          />
        </div>

        {/* Content */}
        <div className={styles.content}>
          <h2>
            Built for <span>Aspirants Like You</span>
          </h2>

          <p className={styles.description}>
            Whether you are preparing for UPSC, SSC, Banking,
            Railway, State PSC, Defence or Teaching exams — we
            provide the practice, competition and consistency
            you need.
          </p>

          <div className={styles.featureGrid}>
            {ABOUT_FEATURES.map((feature) => {
              const Icon =
                FEATURE_ICONS[
                  feature.icon as keyof typeof FEATURE_ICONS
                ];

              return (
                <div className={styles.featureCard} key={feature.title}>
                  <Icon size={32} />
                  <h3>{feature.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
