
"use client";

import { Clock3, Zap } from "lucide-react";

import styles from "./QuizHeader.module.scss";

interface QuizHeaderProps {
  title?: string;
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  timeLeft?: number;
}

export default function QuizHeader({
  title = "Daily Current Affairs Quiz",
  currentQuestion,
  totalQuestions,
  score,
  timeLeft = 900,
}: QuizHeaderProps) {
  const progress =
    totalQuestions > 0
      ? Math.min((currentQuestion / totalQuestions) * 100, 100)
      : 0;

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <section className={styles.quizHeader}>
      {/* Title */}
      <div className={styles.headerTop}>
        <div className={styles.titleIcon}>
          <Zap size={21} />
        </div>

        <h1>{title}</h1>
      </div>

      {/* Score and Timer */}
      <div className={styles.headerStats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Zap size={17} />
          </div>

          <div className={styles.statContent}>
            <span>Your Score</span>
            <strong>{score} pts</strong>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Clock3 size={17} />
          </div>

          <div className={styles.statContent}>
            <span>Time Remaining</span>
            <strong>{formatTime(timeLeft)}</strong>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className={styles.progressSection}>
        <div className={styles.progressInfo}>
          <span>
            Question <strong>{currentQuestion}</strong> of{" "}
            <strong>{totalQuestions}</strong>
          </span>

          <span className={styles.progressPercentage}>
            {Math.round(progress)}%
          </span>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quiz progress"
        >
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
