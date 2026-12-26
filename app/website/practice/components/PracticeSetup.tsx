
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Target, GraduationCap, Tag, ChartNoAxesColumnIncreasing,
  Layers3, ChevronDown, Play, } from "lucide-react";
import styles from "./PracticeSetup.module.scss";

export interface PracticeFilters {
  exam: string;
  topic: string;
  difficulty: string;
  questionCount: number;
}

interface PracticeSetupProps {
  onStart?: (filters: PracticeFilters) => void;
}

const EXAMS = [ "All Exams", "UPSC CSE", "SSC CGL", "SSC CHSL", "IBPS PO", "SBI PO", "Railway RRB", "State PSC", "Defence", "Teaching", "CUET",];

const TOPICS = [ "All Topics", "National Affairs", "International Affairs", "Economy", "Science & Technology", "Sports", "Awards & Honours", "Appointments",
  "Environment",
  "Government Schemes",
  "Important Days",
];

const DIFFICULTIES = [ "All Levels", "Easy", "Medium", "Hard",];

const QUESTION_COUNTS = [5, 10, 20, 50];

export default function PracticeSetup({
  onStart,
}: PracticeSetupProps) {
  const router = useRouter();

  const [exam, setExam] = useState("All Exams");
  const [topic, setTopic] = useState("All Topics");
  const [difficulty, setDifficulty] = useState("All Levels");
  const [questionCount, setQuestionCount] = useState(10);

  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      router.push("/quiz");
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdown((previous) =>
        previous !== null ? previous - 1 : null
      );
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown, router]);

  const handleStart = () => {
    if (countdown !== null) return;

    const filters: PracticeFilters = {
      exam,
      topic,
      difficulty,
      questionCount,
    };

    onStart?.(filters);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setCountdown(3);
  };

  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <div className={styles.heading}>
          <Target className={styles.headingIcon} />
          <h2>Practice Setup</h2>
        </div>

        <div className={styles.formGrid}>
          {/* Exam */}
          <div className={styles.field}>
            <label htmlFor="practice-exam">
              <GraduationCap />
              Select Exam
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="practice-exam"
                value={exam}
                disabled={countdown !== null}
                onChange={(e) => setExam(e.target.value)}
              >
                {EXAMS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Topic */}
          <div className={styles.field}>
            <label htmlFor="practice-topic">
              <Tag />
              Topic / Category
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="practice-topic"
                value={topic}
                disabled={countdown !== null}
                onChange={(e) => setTopic(e.target.value)}
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Difficulty */}
          <div className={styles.field}>
            <label htmlFor="practice-difficulty">
              <ChartNoAxesColumnIncreasing />
              Difficulty
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="practice-difficulty"
                value={difficulty}
                disabled={countdown !== null}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Question Count */}
          <div className={styles.field}>
            <label>
              <Layers3 />
              No. of Questions
            </label>

            <div className={styles.countSelector}>
              {QUESTION_COUNTS.map((count) => (
                <button
                  key={count}
                  type="button"
                  disabled={countdown !== null}
                  className={
                    questionCount === count
                      ? styles.activeCount
                      : ""
                  }
                  onClick={() => setQuestionCount(count)}
                  aria-pressed={questionCount === count}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Start */}
          <button
            type="button"
            className={styles.startButton}
            onClick={handleStart}
            disabled={countdown !== null}
          >
            {countdown !== null ? (
              <>
                <span>Starting in {countdown}...</span>
                <span>{countdown}</span>
              </>
            ) : (
              <>
                <Play size={18} fill="currentColor" />
                <span>Start Practice</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
