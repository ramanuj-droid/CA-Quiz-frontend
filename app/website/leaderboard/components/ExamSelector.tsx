
"use client";

import {
  Layers,
  Trophy,
  Landmark,
  ClipboardList,
  TrainFront,
  MapPin,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

import styles from "./ExamSelector.module.scss";

const EXAMS = [
  { id: "overall", label: "Overall", icon: Trophy },
  { id: "upsc", label: "UPSC", icon: Landmark },
  { id: "ssc", label: "SSC", icon: ClipboardList },
  { id: "banking", label: "Banking", icon: Landmark },
  { id: "railway", label: "Railway", icon: TrainFront },
  { id: "state-psc", label: "State PSC", icon: MapPin },
  { id: "defence", label: "Defence", icon: ShieldCheck },
  { id: "teaching", label: "Teaching", icon: GraduationCap },
];

interface ExamSelectorProps {
  selectedExam: string;
  onExamChange: (exam: string) => void;
}

export default function ExamSelector({
  selectedExam,
  onExamChange,
}: ExamSelectorProps) {
  return (
    <section className={styles.wrapper}>
      <div className={styles.heading}>
        <Layers size={25} />
        <h2>Select Exam</h2>
      </div>

      <div className={styles.examList}>
        {EXAMS.map((exam) => {
          const Icon = exam.icon;
          const isActive = selectedExam === exam.id;

          return (
            <button
              key={exam.id}
              type="button"
              className={`${styles.examButton} ${
                isActive ? styles.active : ""
              }`}
              onClick={() => onExamChange(exam.id)}
              aria-pressed={isActive}
            >
              <Icon size={21} />
              <span>{exam.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
