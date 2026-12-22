
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import QuizHeader from "./components/QuizHeader";
import QuestionSection, {
  type QuestionOption,
} from "./components/QuestionSection";
import QuizFooter from "./components/QuizFooter";

import styles from "./quiz.module.scss";

interface QuizQuestion {
  id: number;
  question: string;
  options: QuestionOption[];
  correctAnswer: string;
  explanation: string;
}

const SAMPLE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      "Which organisation publishes the World Economic Outlook report?",
    options: [
      { value: "A", label: "World Bank" },
      { value: "B", label: "International Monetary Fund" },
      { value: "C", label: "United Nations" },
      { value: "D", label: "World Trade Organization" },
    ],
    correctAnswer: "B",
    explanation:
      "The International Monetary Fund publishes the World Economic Outlook report, which analyses global economic developments.",
  },
  {
    id: 2,
    question:
      "Which gas is primarily responsible for the greenhouse effect caused by human activities?",
    options: [
      { value: "A", label: "Oxygen" },
      { value: "B", label: "Nitrogen" },
      { value: "C", label: "Carbon dioxide" },
      { value: "D", label: "Hydrogen" },
    ],
    correctAnswer: "C",
    explanation:
      "Carbon dioxide is a major human-caused greenhouse gas, primarily released through fossil fuel combustion and deforestation.",
  },
  {
    id: 3,
    question:
      "What is the primary objective of India's Digital India initiative?",
    options: [
      { value: "A", label: "Digital infrastructure and services" },
      { value: "B", label: "Increasing agricultural exports" },
      { value: "C", label: "Expanding railway networks" },
      { value: "D", label: "Promoting traditional industries" },
    ],
    correctAnswer: "A",
    explanation:
      "Digital India aims to transform India into a digitally empowered society and knowledge economy.",
  },
  {
    id: 4,
    question:
      "Which institution is responsible for regulating monetary policy in India?",
    options: [
      { value: "A", label: "SEBI" },
      { value: "B", label: "NITI Aayog" },
      { value: "C", label: "Ministry of Finance" },
      { value: "D", label: "Reserve Bank of India" },
    ],
    correctAnswer: "D",
    explanation:
      "The Reserve Bank of India is India's central bank and is responsible for monetary policy.",
  },
  {
    id: 5,
    question:
      "Which international organisation is primarily associated with global public health?",
    options: [
      { value: "A", label: "WHO" },
      { value: "B", label: "UNESCO" },
      { value: "C", label: "ILO" },
      { value: "D", label: "WTO" },
    ],
    correctAnswer: "A",
    explanation:
      "The World Health Organization is the United Nations agency responsible for international public health.",
  },
];

const QUIZ_DURATION = 15 * 60;

export default function QuizPage() {
  const router = useRouter();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  const questions = SAMPLE_QUESTIONS;
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  useEffect(() => {
    if (isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          setIsFinished(true);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || answerSubmitted) return;

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore((previous) => previous + 1);
    }

    setAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!answerSubmitted) return;

    if (currentQuestionIndex === totalQuestions - 1) {
      setIsFinished(true);
      return;
    }

    setCurrentQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswerSubmitted(false);
  };

  const handleExitQuiz = () => {
    router.push("/");
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  if (isFinished) {
    return (
      <main className={styles.quizPage}>
        <section className={styles.resultCard}>
          <div className={styles.resultIcon}>🏆</div>

          <p className={styles.resultEyebrow}>QUIZ COMPLETED</p>

          <h1>Great effort!</h1>

          <p className={styles.resultDescription}>
            You have completed today's current affairs practice quiz.
          </p>

          <div className={styles.resultScore}>
            <span>Your Score</span>
            <strong>
              {score} / {totalQuestions}
            </strong>
          </div>

          <div className={styles.resultStats}>
            <div>
              <strong>{score}</strong>
              <span>Correct</span>
            </div>

            <div>
              <strong>{totalQuestions - score}</strong>
              <span>Incorrect / Unanswered</span>
            </div>

            <div>
              <strong>
                {Math.round((score / totalQuestions) * 100)}%
              </strong>
              <span>Accuracy</span>
            </div>
          </div>

          <button
            className={styles.restartButton}
            onClick={() => router.push("/")}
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
          title="Daily Current Affairs Quiz"
          category="General Awareness"
          difficulty="MEDIUM"
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={totalQuestions}
          score={score}
          timeLeft={timeLeft}
          audioEnabled={audioEnabled}
          onToggleAudio={() =>
            setAudioEnabled((previous) => !previous)
          }
        />

        <QuestionSection
          questionNumber={currentQuestionIndex + 1}
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={setSelectedAnswer}
          answerSubmitted={answerSubmitted}
          correctAnswer={
            answerSubmitted ? currentQuestion.correctAnswer : undefined
          }
          explanation={
            answerSubmitted ? currentQuestion.explanation : undefined
          }
        />

        <QuizFooter
          selectedAnswer={selectedAnswer}
          answerSubmitted={answerSubmitted}
          isLastQuestion={currentQuestionIndex === totalQuestions - 1}
          onSubmitAnswer={handleSubmitAnswer}
          onNextQuestion={handleNextQuestion}
          onExitQuiz={handleExitQuiz}
        />

        <div className={styles.quizBottomNote}>
          <span>CurrentAffairQuiz</span>
          <span>Stay focused. Keep learning.</span>
        </div>
      </div>
    </main>
  );
}
