
"use client";

import { useState } from "react";

import {
  Target,
  SlidersHorizontal,
  GraduationCap,
  Layers3,
  ChevronDown,
  Play,
} from "lucide-react";

import type {  ExamType,  QuestionCount,} from "../../quiz/services/quiz.services";

import styles from "./QuizSetup.module.scss";

export interface QuizFilters {
  exam: ExamType;
  questionCount: QuestionCount;
}

interface QuizSetupProps {
  onStart: (filters: QuizFilters) => void | Promise<void>;
}

const EXAM_OPTIONS: {
  label: string;
  value: ExamType;
}[] = [
  { label: "UPSC CSE", value: "UPSC" },
  { label: "SSC CGL", value: "SSC_CGL" },
  { label: "SSC CHSL", value: "SSC_CHSL" },
  { label: "SSC MTS", value: "SSC_MTS" },
  { label: "Banking", value: "BANKING" },
  { label: "Railway", value: "RAILWAY" },
];

const QUESTION_COUNTS: QuestionCount[] = [5, 10, 20];

export default function QuizSetup({ onStart }: QuizSetupProps) {
  const [exam, setExam] = useState<ExamType>("UPSC");
  const [questionCount, setQuestionCount] =
    useState<QuestionCount>(10);

  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStart = async () => {
    if (isStarting) return;

    try {
      setIsStarting(true);
      setError(null);

      await onStart({
        exam,
        questionCount,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to start the quiz. Please try again.";

      setError(message);
    } finally {
      setIsStarting(false);
    }
  };

  return (
    <section className={styles.quizSection}>
      <div className={styles.quizCard}>

        {/* Section Header */}
        <div className={styles.cardHeader}>
          <div className={styles.heading}>
            <Target size={34} strokeWidth={2.2} />
            <h2>Start a Current Affairs Quiz</h2>
          </div>

          <div className={styles.customizeBadge}>
            <SlidersHorizontal size={17} />
            <span>Customize your quiz</span>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filtersGrid}>

          {/* Exam */}
          <div className={styles.filterGroup}>
            <label htmlFor="exam">
              <GraduationCap />
              <span>Select Exam</span>
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="exam"
                value={exam}
                disabled={isStarting}
                onChange={(e) =>
                  setExam(e.target.value as ExamType)
                }
              >
                {EXAM_OPTIONS.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown />
            </div>
          </div>

          {/* Question Count */}
          <div className={styles.filterGroup}>
            <label>
              <Layers3 />
              <span>No. of Questions</span>
            </label>

            <div className={styles.questionSelector}>
              {QUESTION_COUNTS.map((count) => (
                <button
                  key={count}
                  type="button"
                  disabled={isStarting}
                  className={
                    questionCount === count
                      ? styles.selected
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

        </div>

        {/* Error */}
        {error && (
          <p role="alert" className={styles.errorMessage}>
            {error}
          </p>
        )}

        {/* Start Button */}
        <div className={styles.startWrapper}>
          <button
            type="button"
            className={styles.startButton}
            onClick={handleStart}
            disabled={isStarting}
          >
            {isStarting ? (
              <>
                <span>Generating Quiz...</span>
                <span className={styles.countdownNumber}>
                  ...
                </span>
              </>
            ) : (
              <>
                <span>Start Quiz</span>
                <Play size={19} fill="currentColor" />
              </>
            )}
          </button>
        </div>

      </div>
    </section>
  );
}
