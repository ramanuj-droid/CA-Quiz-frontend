
"use client";

import { LogOut } from "lucide-react";

import styles from "./QuizFooter.module.scss";

interface QuizFooterProps {
  onExitQuiz: () => void;
}

export default function QuizFooter({
  onExitQuiz,
}: QuizFooterProps) {
  return (
    <footer className={styles.quizFooter}>
      <button
        type="button"
        className={styles.exitButton}
        onClick={onExitQuiz}
      >
        <LogOut size={17} />
        <span>Exit Quiz</span>
      </button>

      <p className={styles.footerText}>
        Stay focused. Keep learning.
      </p>
    </footer>
  );
}
