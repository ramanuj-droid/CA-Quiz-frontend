
"use client";

import { Check, X, Lightbulb, CircleHelp } from "lucide-react";
import styles from "./QuestionSection.module.scss";

export interface QuestionOption {
  value: string;
  label: string;
}

interface QuestionSectionProps {
  questionNumber: number;
  question: string;
  options: QuestionOption[];
  selectedAnswer: string | null;
  onSelectAnswer: (value: string) => void;
  answerSubmitted?: boolean;
  correctAnswer?: string;
  explanation?: string;
}

export default function QuestionSection({
  questionNumber,
  question,
  options,
  selectedAnswer,
  onSelectAnswer,
  answerSubmitted = false,
  correctAnswer,
  explanation,
}: QuestionSectionProps) {
  const getOptionClass = (value: string) => {
    if (!answerSubmitted) {
      return selectedAnswer === value ? styles.selected : "";
    }

    if (value === correctAnswer) return styles.correct;

    if (selectedAnswer === value && value !== correctAnswer) {
      return styles.incorrect;
    }

    return styles.disabled;
  };

  return (
    <section className={styles.questionSection}>
      <div className={styles.questionTop}>
        <div className={styles.questionLabel}>
          <CircleHelp size={18} />
          <span>QUESTION {questionNumber}</span>
        </div>

        <span className={styles.instruction}>
          Select the correct answer
        </span>
      </div>

      <h2 className={styles.questionText}>{question}</h2>

      <div className={styles.optionsList}>
        {options.map((option, index) => {
          const optionClass = getOptionClass(option.value);

          return (
            <button
              key={option.value}
              type="button"
              disabled={answerSubmitted}
              onClick={() => onSelectAnswer(option.value)}
              className={`${styles.optionCard} ${optionClass}`}
            >
              <span className={styles.optionLetter}>
                {String.fromCharCode(65 + index)}
              </span>

              <span className={styles.optionText}>
                {option.label}
              </span>

              {answerSubmitted && option.value === correctAnswer && (
                <Check className={styles.answerIcon} size={21} />
              )}

              {answerSubmitted &&
                selectedAnswer === option.value &&
                option.value !== correctAnswer && (
                  <X className={styles.answerIcon} size={21} />
                )}
            </button>
          );
        })}
      </div>

      {answerSubmitted && (
        <div
          className={`${styles.feedbackBox} ${
            selectedAnswer === correctAnswer
              ? styles.feedbackCorrect
              : styles.feedbackIncorrect
          }`}
        >
          <div className={styles.feedbackHeading}>
            {selectedAnswer === correctAnswer ? (
              <>
                <Check size={20} />
                <strong>Correct Answer!</strong>
              </>
            ) : (
              <>
                <X size={20} />
                <strong>Incorrect Answer</strong>
              </>
            )}
          </div>

          <div className={styles.explanation}>
            <Lightbulb size={19} />
            <div>
              <strong>Explanation</strong>
              <p>{explanation || "No explanation available."}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
