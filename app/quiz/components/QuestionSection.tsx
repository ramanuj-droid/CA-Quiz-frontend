"use client";

import { Check, X, CircleHelp, Lightbulb } from "lucide-react";

import styles from "./QuestionSection.module.scss";

export interface QuestionOption {
  value: string;
  text: string;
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
  isCorrect?: boolean;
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
  isCorrect,
}: QuestionSectionProps) {
  const wasCorrect =
    isCorrect ?? selectedAnswer === correctAnswer;

  const getOptionClass = (value: string) => {
    if (!answerSubmitted) {
      return selectedAnswer === value ? styles.selected : "";
    }

    if (value === correctAnswer) {
      return styles.correct;
    }

    if (value === selectedAnswer && value !== correctAnswer) {
      return styles.incorrect;
    }

    return styles.disabled;
  };

  const handleOptionClick = (value: string) => {
    if (answerSubmitted || selectedAnswer !== null) return;

    onSelectAnswer(value);
  };

  return (
    <section className={styles.questionSection}>
      {/* Question Header */}
      <div className={styles.questionTop}>
        <div className={styles.questionLabel}>
          <CircleHelp size={18} />
          <span>QUESTION {questionNumber}</span>
        </div>

        <span className={styles.instruction}>
          {answerSubmitted
            ? wasCorrect
              ? "Correct answer!"
              : "Incorrect answer"
            : selectedAnswer
              ? "Answer selected"
              : "Select your answer"}
        </span>
      </div>

      {/* Question */}
      <h2 className={styles.questionText}>
        {question}
      </h2>

      {/* Options */}
      <div className={styles.optionsList}>
        {options.map((option, index) => {
          const optionClass = getOptionClass(option.value);

          return (
            <button
              key={option.value}
              type="button"
              disabled={answerSubmitted || selectedAnswer !== null}
              aria-pressed={selectedAnswer === option.value}
              onClick={() => handleOptionClick(option.value)}
              className={`${styles.optionCard} ${optionClass}`}
            >
              <span className={styles.optionLetter}>
                {String.fromCharCode(65 + index)}
              </span>

              <span className={styles.optionText}>
                {option.text}
              </span>

              {answerSubmitted &&
                option.value === correctAnswer && (
                  <Check
                    className={styles.answerIcon}
                    size={21}
                  />
                )}

              {answerSubmitted &&
                option.value === selectedAnswer &&
                option.value !== correctAnswer && (
                  <X
                    className={styles.answerIcon}
                    size={21}
                  />
                )}
            </button>
          );
        })}
      </div>

      {/* Answer Feedback */}
      {answerSubmitted && (
        <div
          className={`${styles.feedbackBox} ${
            wasCorrect
              ? styles.feedbackCorrect
              : styles.feedbackIncorrect
          }`}
        >
          <div className={styles.feedbackHeading}>
            {wasCorrect ? (
              <Check size={18} />
            ) : (
              <X size={18} />
            )}

            <strong>
              {wasCorrect
                ? "Well done! Correct answer."
                : "Incorrect answer. Keep learning!"}
            </strong>
          </div>

          {explanation && (
            <div className={styles.explanation}>
              <Lightbulb size={18} />

              <div>
                <strong>Explanation</strong>
                <p>{explanation}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}