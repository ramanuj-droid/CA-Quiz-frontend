
"use client";

import {
  Clock3,
  Volume2,
  VolumeX,
  Headphones,
  Zap,
} from "lucide-react";

import styles from "./QuizHeader.module.scss";

interface QuizHeaderProps {
  title?: string;
  category?: string;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  timeLeft?: number;
  audioEnabled?: boolean;
  onToggleAudio?: () => void;
}

export default function QuizHeader({
  title = "Daily Current Affairs Quiz",
  category = "General Awareness",
  difficulty = "MEDIUM",
  currentQuestion,
  totalQuestions,
  score,
  timeLeft = 900,
  audioEnabled = true,
  onToggleAudio,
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

  const difficultyClass = {
    EASY: styles.easy,
    MEDIUM: styles.medium,
    HARD: styles.hard,
  }[difficulty];

  return (
    <section className={styles.quizHeader}>
      <div className={styles.topSection}>
        <div className={styles.titleSection}>
          <div className={styles.titleIcon}>
            <Zap size={22} />
          </div>

          <div>
            <h1>{title}</h1>
            <p>Stay sharp. Keep learning.</p>
          </div>
        </div>

        <div className={styles.headerStats}>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>
              <Zap size={17} />
            </span>
            <div>
              <small>Your Score</small>
              <strong>{score} pts</strong>
            </div>
          </div>

          <div className={styles.statCard}>
            <span className={styles.statIcon}>
              <Clock3 size={17} />
            </span>
            <div>
              <small>Time Remaining</small>
              <strong>{formatTime(timeLeft)}</strong>
            </div>
          </div>

          <button
            type="button"
            className={styles.audioButton}
            onClick={onToggleAudio}
            aria-label={audioEnabled ? "Mute audio" : "Enable audio"}
            title={audioEnabled ? "Mute audio" : "Enable audio"}
          >
            {audioEnabled ? (
              <Volume2 size={20} />
            ) : (
              <VolumeX size={20} />
            )}
          </button>
        </div>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressInfo}>
          <div className={styles.questionCount}>
            Question <strong>{currentQuestion}</strong> of{" "}
            <strong>{totalQuestions}</strong>
          </div>

          <div className={styles.progressPercentage}>
            {Math.round(progress)}% completed
          </div>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className={styles.metaSection}>
        <div className={styles.metaItem}>
          <Headphones size={17} />
          <span>{category}</span>
        </div>

        <span className={`${styles.difficultyBadge} ${difficultyClass}`}>
          {difficulty}
        </span>
      </div>
    </section>
  );
}
