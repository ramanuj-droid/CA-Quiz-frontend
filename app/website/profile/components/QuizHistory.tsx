"use client";

import { useMemo, useState } from "react";
import { useQuizAttempts } from "../hooks/useQuizAttempts";
import { getQuizAttemptById, type QuizAttempt,} from "../service/quizAttempt.service";
import styles from "./QuizHistory.module.scss";

type ExamFilter = "ALL" | "UPSC" | "SSC" | "BANKING" | "RAILWAY";

interface AttemptAnswer {
  questionId: string;
  question: string;
  options: {
    value: string;
    text: string;
  }[];
  selectedAnswers: string[];
  correctAnswers?: string[];
  isCorrect: boolean | null;
  pointsAwarded: number;
  explanation?: string;
}

interface AttemptDetails {
  attemptId: string;
  status: string;
  score: number;
  accuracy: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  startedAt: string;
  completedAt?: string;
  timeTaken: number;
  answers: AttemptAnswer[];
  quiz?: {
    _id: string;
    exam: string;
  } | null;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

const formatTime = (seconds: number) => {
  const safeSeconds = Math.max(0, seconds || 0);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const formatDate = (date?: string) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getExamLabel = (exam: string) => {
  if (exam.startsWith("SSC")) return "SSC";

  return exam;
};

const getExamClass = (exam: string) => {
  const label = getExamLabel(exam).toLowerCase();

  return styles[label] || "";
};


const getQuizTitle = (attempt: QuizAttempt): string => {
  if (
    attempt.quiz &&
    "title" in attempt.quiz &&
    typeof attempt.quiz.title === "string" &&
    attempt.quiz.title.trim()
  ) {
    return attempt.quiz.title;
  }

  const exam = getExamLabel(attempt.exam);

  return `${exam} Current Affairs Quiz`;
};


export default function QuizHistory() {
  const {
    attempts,
    loading,
    error,
    pagination,
  } = useQuizAttempts(1, 100);

  const [examFilter, setExamFilter] =
    useState<ExamFilter>("ALL");

  const [selectedAttempt, setSelectedAttempt] =
    useState<AttemptDetails | null>(null);

  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(
    null
  );

  const filteredAttempts = useMemo(() => {
    const completedAttempts = attempts.filter(
      (attempt) => attempt.status === "COMPLETED"
    );

    const filtered =
      examFilter === "ALL"
        ? completedAttempts
        : completedAttempts.filter((attempt) => {
            if (examFilter === "SSC") {
              return attempt.exam.startsWith("SSC");
            }

            return attempt.exam === examFilter;
          });

    return [...filtered].sort(
      (a, b) =>
        new Date(b.completedAt || b.createdAt).getTime() -
        new Date(a.completedAt || a.createdAt).getTime()
    );
  }, [attempts, examFilter]);

  const handleViewAttempt = async (attemptId: string) => {
    try {
      setDetailsLoading(true);
      setDetailsError(null);
      setSelectedAttempt(null);

      const result = await getQuizAttemptById(attemptId);

      setSelectedAttempt(result as AttemptDetails);
    } catch (err: unknown) {
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to fetch quiz attempt details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetails = () => {
    setSelectedAttempt(null);
    setDetailsError(null);
  };

  return (
    <section className={styles.historySection}>
      <div className={styles.historyHeader}>
        <div>
          <span className={styles.eyebrow}>
            YOUR LEARNING JOURNEY
          </span>

          <h1>Quiz History</h1>

          <p>
            Review your previous quiz attempts and results.
          </p>
        </div>

        <div className={styles.filterWrapper}>
          <label htmlFor="examFilter">
            Filter by exam
          </label>

          <select
            id="examFilter"
            value={examFilter}
            onChange={(event) =>
              setExamFilter(event.target.value as ExamFilter)
            }
          >
            <option value="ALL">All Exams</option>
            <option value="UPSC">UPSC</option>
            <option value="SSC">SSC</option>
            <option value="BANKING">Banking</option>
            <option value="RAILWAY">Railway</option>
          </select>
        </div>
      </div>

      <div className={styles.historyCard}>
        <div className={styles.cardTop}>
          <div>
            <h2>Previous Attempts</h2>
            <p>Your recently completed quizzes</p>
          </div>

          <span className={styles.attemptCount}>
            {loading
              ? "Loading..."
              : `${formatNumber(filteredAttempts.length)} Attempts`}
          </span>
        </div>

        {loading ? (
          <div className={styles.emptyState}>
            <h3>Loading quiz history...</h3>
            <p>Please wait while we fetch your attempts.</p>
          </div>
        ) : error ? (
          <div className={styles.emptyState}>
            <h3>Unable to load quiz history</h3>
            <p>{error}</p>
          </div>
        ) : filteredAttempts.length > 0 ? (
          <div className={styles.tableWrapper}>
            <table className={styles.historyTable}>
              <thead>
                <tr>
                  <th>Quiz</th>
                  <th>Exam</th>
                  <th>Score</th>
                  <th>Accuracy</th>
                  <th>Time Taken</th>
                  <th>Attempted On</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAttempts.map((attempt) => (
                  <tr key={attempt._id}>
                    <td className={styles.quizTitle}>
                      {getQuizTitle(attempt)}
                    </td>

                    <td>
                      <span
                        className={`${styles.examBadge} ${getExamClass(
                          attempt.exam
                        )}`}
                      >
                        {getExamLabel(attempt.exam)}
                      </span>
                    </td>

                    <td className={styles.score}>
                      {attempt.score}/{attempt.totalQuestions}
                    </td>

                    <td>
                      <span
                        className={`${styles.accuracy} ${
                          attempt.accuracy >= 75
                            ? styles.good
                            : styles.average
                        }`}
                      >
                        {attempt.accuracy}%
                      </span>
                    </td>

                    <td>{formatTime(attempt.timeTaken)}</td>

                    <td>
                      {formatDate(
                        attempt.completedAt || attempt.createdAt
                      )}
                    </td>

                    <td>
                      <button
                        type="button"
                        className={styles.viewButton}
                        onClick={() =>
                          handleViewAttempt(attempt._id)
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📋</div>

            <h3>No attempts found</h3>

            <p>
              {examFilter === "ALL"
                ? "Complete your first quiz to see your history here."
                : `You haven't completed a ${examFilter} quiz yet.`}
            </p>
          </div>
        )}

        {!loading && pagination && pagination.total > 100 && (
          <p className={styles.paginationInfo}>
            Showing the latest 100 attempts.
          </p>
        )}
      </div>

      {/* Attempt Details */}
      {(detailsLoading || detailsError || selectedAttempt) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quiz attempt details"
          onClick={closeDetails}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(15, 12, 25, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "760px",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: "24px",
              color: "#292438",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ fontSize: "20px", fontWeight: 700 }}>
                Attempt Details
              </h2>

              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close attempt details"
                style={{
                  border: "1px solid #e5e1ed",
                  borderRadius: "8px",
                  padding: "6px 12px",
                }}
              >
                Close
              </button>
            </div>

            {detailsLoading ? (
              <p>Loading attempt details...</p>
            ) : detailsError ? (
              <p role="alert">{detailsError}</p>
            ) : selectedAttempt ? (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: "12px",
                    marginBottom: "24px",
                  }}
                >
                  {[
                    {
                      label: "Score",
                      value: `${selectedAttempt.score}/${selectedAttempt.totalQuestions}`,
                    },
                    {
                      label: "Accuracy",
                      value: `${selectedAttempt.accuracy}%`,
                    },
                    {
                      label: "Correct",
                      value: String(selectedAttempt.correctAnswers),
                    },
                    {
                      label: "Incorrect",
                      value: String(selectedAttempt.incorrectAnswers),
                    },
                    {
                      label: "Unanswered",
                      value: String(selectedAttempt.unanswered),
                    },
                    {
                      label: "Time Taken",
                      value: formatTime(selectedAttempt.timeTaken),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        padding: "14px",
                        background: "#f8f6fc",
                        borderRadius: "10px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#777",
                          marginBottom: "5px",
                        }}
                      >
                        {item.label}
                      </p>

                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>

                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    marginBottom: "16px",
                  }}
                >
                  Question Review
                </h3>

                <div style={{ display: "grid", gap: "16px" }}>
                  {selectedAttempt.answers.map((answer, index) => (
                    <div
                      key={answer.questionId}
                      style={{
                        border: "1px solid #ebe8f0",
                        borderRadius: "12px",
                        padding: "16px",
                      }}
                    >
                      <p
                        style={{
                          fontWeight: 600,
                          marginBottom: "12px",
                        }}
                      >
                        Q{index + 1}. {answer.question}
                      </p>

                      <div style={{ display: "grid", gap: "8px" }}>
                        {answer.options.map((option) => {
                          const isCorrect =
                            answer.correctAnswers?.includes(
                              option.value
                            );

                          const isSelected =
                            answer.selectedAnswers.includes(
                              option.value
                            );

                          return (
                            <div
                              key={option.value}
                              style={{
                                padding: "9px 12px",
                                borderRadius: "8px",
                                background: isCorrect
                                  ? "#e9f8ef"
                                  : isSelected
                                    ? "#fff0ed"
                                    : "#f8f7fa",
                                border: isCorrect
                                  ? "1px solid #9bd8b1"
                                  : isSelected
                                    ? "1px solid #edb2a7"
                                    : "1px solid transparent",
                              }}
                            >
                              <strong>{option.value}.</strong>{" "}
                              {option.text}

                              {isCorrect && " ✓ Correct answer"}
                              {!isCorrect && isSelected && " — Your answer"}
                            </div>
                          );
                        })}
                      </div>

                      {answer.explanation && (
                        <div
                          style={{
                            marginTop: "12px",
                            padding: "12px",
                            background: "#f6f3fc",
                            borderRadius: "8px",
                          }}
                        >
                          <strong>Explanation</strong>
                          <p style={{ marginTop: "5px" }}>
                            {answer.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}