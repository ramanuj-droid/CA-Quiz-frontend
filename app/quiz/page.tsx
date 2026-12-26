
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import QuizHeader from "./components/QuizHeader";
import QuestionSection from "./components/QuestionSection";

import { useQuizContext } from "../context/QuizContext";

import type { OptionValue } from "./services/quiz.services";

import styles from "./quiz.module.scss";

const QUIZ_DURATION = 15 * 60;
const FEEDBACK_DELAY = 1200;

interface AnswerFeedback {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
}

export default function QuizPage() {
  const router = useRouter();

  const {
    quizId,
    exam,
    questions,
    selectedAnswers,
    result,
    selectAnswer,
    submitQuiz,
    checkAnswer,
    isSubmitting,
    error,
  } = useQuizContext();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const autoSubmitStarted = useRef(false);
  const answerProcessing = useRef(false);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQuestionIndex];

  const selectedAnswer = currentQuestion
    ? selectedAnswers[currentQuestion.questionId] ?? null
    : null;

  const isFinished = result !== null;

  useEffect(() => {
    if (!quizId || questions.length === 0) {
      router.replace("/website");
    }
  }, [quizId, questions.length, router]);

  // Quiz timer.
  useEffect(() => {
    if (isFinished || !quizId) return;

    const timer = window.setInterval(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isFinished, quizId]);

  // Automatically submit when time expires.
  useEffect(() => {
    if (
      timeLeft !== 0 ||
      isFinished ||
      isSubmitting ||
      !quizId ||
      autoSubmitStarted.current
    ) {
      return;
    }

    autoSubmitStarted.current = true;

    const handleTimeoutSubmission = async () => {
      try {
        setSubmissionError(null);
        await submitQuiz();
      } catch (err) {
        autoSubmitStarted.current = false;

        setSubmissionError(
          err instanceof Error
            ? err.message
            : "Automatic submission failed. Please try again."
        );
      }
    };

    void handleTimeoutSubmission();
  }, [timeLeft, isFinished, isSubmitting, quizId, submitQuiz]);

  // Clean up pending feedback timer.
  useEffect(() => {
    return () => {
      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  const handleSelectAnswer = async (value: string) => {
    if (
      isFinished ||
      isSubmitting ||
      isCheckingAnswer ||
      feedback ||
      answerProcessing.current ||
      !currentQuestion
    ) {
      return;
    }

    if (!["A", "B", "C", "D"].includes(value)) return;

    answerProcessing.current = true;
    setIsCheckingAnswer(true);
    setSubmissionError(null);

    const answer = value as OptionValue;

    selectAnswer(currentQuestion.questionId, answer);

    try {
      const response = await checkAnswer(
        currentQuestion.questionId,
        answer
      );

      const answerFeedback: AnswerFeedback = {
        isCorrect: response.isCorrect,
        correctAnswer: response.correctAnswer,
        explanation: response.explanation,
      };

      setFeedback(answerFeedback);

      feedbackTimer.current = setTimeout(async () => {
        setFeedback(null);
        answerProcessing.current = false;

        if (currentQuestionIndex < totalQuestions - 1) {
          setCurrentQuestionIndex((previous) => previous + 1);
          return;
        }

        // Final answer: automatically submit.
        if (autoSubmitStarted.current) return;

        autoSubmitStarted.current = true;

        try {
          await submitQuiz();
        } catch (err) {
          autoSubmitStarted.current = false;

          setSubmissionError(
            err instanceof Error
              ? err.message
              : "Unable to submit quiz. Please try again."
          );
        }
      }, FEEDBACK_DELAY);
    } catch (err) {
      answerProcessing.current = false;

      setSubmissionError(
        err instanceof Error
          ? err.message
          : "Unable to check your answer. Please try again."
      );
    } finally {
      setIsCheckingAnswer(false);
    }
  };

  const handleBackToHome = () => {
    router.push("/website");
  };

  if (!quizId || !currentQuestion || totalQuestions === 0) {
    return null;
  }

  // Result screen.
  if (isFinished && result) {
    return (
      <main className={styles.quizPage}>
        <section className={styles.resultCard}>
          <div className={styles.resultIcon}>🏆</div>

          <p className={styles.resultEyebrow}>
            QUIZ COMPLETED
          </p>

          <h1>Great effort!</h1>

          <p className={styles.resultDescription}>
            You have completed your current affairs practice quiz.
          </p>

          <div className={styles.resultScore}>
            <span>Your Score</span>
            <strong>
              {result.score} / {result.totalQuestions}
            </strong>
          </div>

          <div className={styles.resultStats}>
            <div>
              <strong>{result.correct}</strong>
              <span>Correct</span>
            </div>

            <div>
              <strong>{result.wrong}</strong>
              <span>Incorrect</span>
            </div>

            <div>
              <strong>{result.unanswered}</strong>
              <span>Unanswered</span>
            </div>
          </div>

          <div className={styles.resultStats}>
            <div>
              <strong>{result.attempted}</strong>
              <span>Attempted</span>
            </div>

            <div>
              <strong>{result.percentage}%</strong>
              <span>Accuracy</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.restartButton}
            onClick={handleBackToHome}
          >
            Back to Home
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.quizPage}>
      <div className={styles.quizContainer}>
        <QuizHeader
          title={`${exam ?? "Current Affairs"} Quiz`}
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={totalQuestions}
          score={0}
          timeLeft={timeLeft}
        />

        <QuestionSection
          questionNumber={currentQuestionIndex + 1}
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={handleSelectAnswer}
          answerSubmitted={feedback !== null}
          correctAnswer={feedback?.correctAnswer}
          explanation={feedback?.explanation}
          isCorrect={feedback?.isCorrect}
        />

        {(submissionError || error) && (
          <p role="alert" className={styles.errorMessage}>
            {submissionError || error}
          </p>
        )}

        <div className={styles.quizBottomNote}>
          <span>
            {isCheckingAnswer
              ? "Checking your answer..."
              : feedback
                ? feedback.isCorrect
                  ? "Correct! Moving to the next question..."
                  : "Not quite! Moving to the next question..."
                : "Select one answer to continue."}
          </span>
        </div>
      </div>
    </main>
  );
}
