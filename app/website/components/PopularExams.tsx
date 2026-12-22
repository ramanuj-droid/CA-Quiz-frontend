
import Link from "next/link";
import {
  Landmark,
  Building2,
  TrainFront,
  Shield,
  BookOpen,
  GraduationCap,
  LayoutGrid,
} from "lucide-react";

import styles from "./PopularExams.module.scss";

const EXAMS = [
  {
    name: "UPSC",
    icon: Landmark,
    color: "upsc",
    value: "upsc",
  },
  {
    name: "SSC",
    icon: Shield,
    color: "ssc",
    value: "ssc",
  },
  {
    name: "Banking",
    icon: Building2,
    color: "banking",
    value: "banking",
  },
  {
    name: "Railway",
    icon: TrainFront,
    color: "railway",
    value: "railway",
  },
  {
    name: "State PSC",
    icon: Landmark,
    color: "state",
    value: "state-psc",
  },
  {
    name: "Defence",
    icon: Shield,
    color: "defence",
    value: "defence",
  },
  {
    name: "Teaching",
    subtitle: "(CTET/TET)",
    icon: BookOpen,
    color: "teaching",
    value: "teaching",
  },
  {
    name: "CUET",
    icon: GraduationCap,
    color: "cuet",
    value: "cuet",
  },
  {
    name: "Other Exams",
    icon: LayoutGrid,
    color: "other",
    value: "other",
  },
];

export default function PopularExams() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.heading}>
          <div className={styles.headingIcon}>
            <GraduationCap size={23} />
          </div>

          <h2>Popular Exam Filters</h2>
        </div>

        <div className={styles.examGrid}>
          {EXAMS.map((exam) => {
            const Icon = exam.icon;

            return (
              <Link
                key={exam.value}
                href={`/exam-wise?exam=${exam.value}`}
                className={`${styles.examCard} ${styles[exam.color]}`}
              >
                <Icon size={27} strokeWidth={2.1} />

                <span className={styles.examName}>
                  {exam.name}

                  {exam.subtitle && (
                    <small>{exam.subtitle}</small>
                  )}
                </span>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
