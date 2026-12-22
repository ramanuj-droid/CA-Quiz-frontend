
"use client";

import {
  ArrowRight,
  CheckCircle2,
  LogOut,
  Send,
  Info,
} from "lucide-react";

import styles from "./QuizFooter.module.scss";

interface QuizFooterProps {
  selectedAnswer: string | null;
  answerSubmitted: boolean;
  isLastQuestion: boolean;
  onSubmitAnswer: () => void;
  onNextQuestion: () => void;
  onExitQuiz: () => void;
  isSubmitting?: boolean;
}

export default function QuizFooter({
  selectedAnswer,
  answerSubmitted,
  isLastQuestion,
  onSubmitAnswer,
  onNextQuestion,
  onExitQuiz,
  isSubmitting = false,
}: QuizFooterProps) {
  return (
    <footer className={styles.quizFooter}>
      <div className={styles.footerInfo}>
        <div className={styles.infoIcon}>
          <Info size={18} />
        </div>

        <p>
          Take your time and choose the answer carefully.
          { !answerSubmitted && (
            <span> You can submit only one answer per question.</span>
          )}
        </p>
      </div>

      <div className={styles.footerActions}>
        <button
          type="button"
          className={styles.exitButton}
          onClick={onExitQuiz}
        >
          <LogOut size={18} />
          <span>Exit Quiz</span>
        </button>

        {!answerSubmitted ? (
          <button
            type="button"
            className={styles.submitButton}
            onClick={onSubmitAnswer}
            disabled={!selectedAnswer || isSubmitting}
          >
            <Send size={18} />
            <span>
              {isSubmitting ? "Submitting..." : "Submit Answer"}
            </span>
          </button>
        ) : (
          <button
            type="button"
            className={styles.nextButton}
            onClick={onNextQuestion}
          >
            {isLastQuestion ? (
              <>
                <CheckCircle2 size={19} />
                <span>Finish Quiz</span>
              </>
            ) : (
              <>
                <span>Next Question</span>
                <ArrowRight size={19} />
              </>
            )}
          </button>
        )}
      </div>
    </footer>
  );
}
