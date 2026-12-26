"use client";

import { useMemo } from "react";
import { useQuizPerformance } from "../hooks/useQuizPerformance";
import { useQuizAttempts } from "../hooks/useQuizAttempts";
import styles from "./AccountOverview.module.scss";

const chartWidth = 700;
const chartHeight = 250;

const padding = { top: 20, right: 20, bottom: 35, left: 35,};

const getY = (accuracy: number) =>
  chartHeight -
  padding.bottom -
  (Math.max(0, Math.min(100, accuracy)) / 100) *
    (chartHeight - padding.top - padding.bottom);

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export default function AccountOverview() {

  const { performance, loading: performanceLoading, error: performanceError, } = useQuizPerformance();
  const { attempts, loading: attemptsLoading, error: attemptsError, } = useQuizAttempts(1, 100);

  const loading = performanceLoading || attemptsLoading;
  const error = performanceError || attemptsError;

  // Latest seven completed attempts, displayed chronologically.
  const performanceData = useMemo(() => {
    return attempts
      .filter((attempt) => {
        if (
          attempt.status !== "COMPLETED" ||
          typeof attempt.accuracy !== "number" ||
          !attempt.completedAt
        ) {
          return false;
        }

        return !Number.isNaN(
          new Date(attempt.completedAt).getTime()
        );
      })
      .sort(
        (a, b) =>
          new Date(a.completedAt!).getTime() -
          new Date(b.completedAt!).getTime()
      )
      .slice(-7)
      .map((attempt, index) => ({
        label: `Attempt ${index + 1}`,
        accuracy: Math.max(
          0,
          Math.min(100, attempt.accuracy)
        ),
      }));
  }, [attempts]);

  const chartData = useMemo(() => {
    if (performanceData.length === 0) {
      return null;
    }

    const getX = (index: number) => {
      if (performanceData.length === 1) {
        return chartWidth / 2;
      }

      return (
        padding.left +
        (index / (performanceData.length - 1)) *
          (chartWidth - padding.left - padding.right)
      );
    };

    const points = performanceData
      .map(
        (item, index) =>
          `${getX(index)},${getY(item.accuracy)}`
      )
      .join(" ");

    const firstAccuracy = performanceData[0].accuracy;
    const lastAccuracy =
      performanceData[performanceData.length - 1].accuracy;

    return {
      points,
      firstAccuracy,
      lastAccuracy,
      ratingChange: Number(
        (lastAccuracy - firstAccuracy).toFixed(2)
      ),
      getX,
    };
  }, [performanceData]);

  const stats = [
    {
      label: "Total Attempts",
      value: formatNumber(performance?.totalAttempts ?? 0),
      note: "Completed quizzes",
      icon: "▤",
      color: "purple",
    },
    {
      label: "Average Accuracy",
      value: `${(performance?.averageAccuracy ?? 0).toFixed(1)}%`,
      note: "Across all completed quizzes",
      icon: "◎",
      color: "green",
    },
    {
      label: "Total Questions",
      value: formatNumber(performance?.totalQuestions ?? 0),
      note: "Across all completed quizzes",
      icon: "▣",
      color: "blue",
    },
    {
      label: "Total Points",
      value: formatNumber(performance?.totalPoints ?? 0),
      note: "All-time points",
      icon: "★",
      color: "orange",
    },
  ];

  if (loading) {
    return (
      <section className={styles.overviewSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>YOUR PROGRESS</span>
            <h1>Account Overview</h1>
            <p>Loading your performance statistics...</p>
          </div>
        </div>

        <div className={styles.chartCard}>
          <p>Fetching your quiz performance...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.overviewSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>YOUR PROGRESS</span>
            <h1>Account Overview</h1>
            <p>Unable to load your performance data.</p>
          </div>
        </div>

        <div className={styles.chartCard}>
          <p role="alert">{error}</p>
        </div>
      </section>
    );
  }

  const ratingChange = chartData?.ratingChange ?? 0;

  return (
    <section className={styles.overviewSection}>
      <div className={styles.sectionHeader}>
        <div>
          <span className={styles.eyebrow}>YOUR PROGRESS</span>
          <h1>Account Overview</h1>
          <p>
            Track your preparation and performance over time.
          </p>
        </div>

        <span className={styles.periodBadge}>
          All-time statistics
        </span>
      </div>

      {/* KPI Cards */}
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div
            className={`${styles.statCard} ${styles[stat.color]}`}
            key={stat.label}
          >
            <div className={styles.statTop}>
              <div className={styles.statIcon}>
                {stat.icon}
              </div>
            </div>

            <span className={styles.statLabel}>
              {stat.label}
            </span>

            <h2>{stat.value}</h2>

            <p>{stat.note}</p>
          </div>
        ))}
      </div>

      {/* Performance Graph */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h2>Performance Trend</h2>
            <p>
              Your accuracy across recent completed quiz attempts
            </p>
          </div>

          {chartData && (
            <div
              className={`${styles.trendBadge} ${
                ratingChange >= 0
                  ? styles.positive
                  : styles.negative
              }`}
            >
              {ratingChange >= 0 ? "↗" : "↘"}{" "}
              {Math.abs(ratingChange).toFixed(1)} points
            </div>
          )}
        </div>

        <div className={styles.chartLegend}>
          <span className={styles.legendDot} />
          Quiz accuracy
        </div>

        {chartData ? (
          <>
            <div className={styles.chartWrapper}>
              <svg
                className={styles.chart}
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                role="img"
                aria-label="Accuracy trend across recent completed quiz attempts"
              >
                <defs>
                  <linearGradient
                    id="ratingGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#8148e8"
                      stopOpacity="0.22"
                    />
                    <stop
                      offset="100%"
                      stopColor="#8148e8"
                      stopOpacity="0.01"
                    />
                  </linearGradient>
                </defs>

                {[0, 25, 50, 75, 100].map((value) => (
                  <g key={value}>
                    <line
                      x1={padding.left}
                      y1={getY(value)}
                      x2={chartWidth - padding.right}
                      y2={getY(value)}
                      stroke="#eeeaf5"
                      strokeDasharray="4 5"
                    />

                    <text
                      x={padding.left - 10}
                      y={getY(value) + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#9995a9"
                    >
                      {value}
                    </text>
                  </g>
                ))}

                {performanceData.length > 1 && (
                  <polygon
                    points={`
                      ${chartData.getX(0)},${chartHeight - padding.bottom}
                      ${chartData.points}
                      ${chartData.getX(performanceData.length - 1)},${chartHeight - padding.bottom}
                    `}
                    fill="url(#ratingGradient)"
                  />
                )}

                <polyline
                  points={chartData.points}
                  fill="none"
                  stroke="#7842dc"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {performanceData.map((item, index) => (
                  <g key={`${item.label}-${index}`}>
                    <circle
                      cx={chartData.getX(index)}
                      cy={getY(item.accuracy)}
                      r="5"
                      fill="#fff"
                      stroke="#7842dc"
                      strokeWidth="2.5"
                    />

                    <text
                      x={chartData.getX(index)}
                      y={chartHeight - 10}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#89859a"
                    >
                      {index + 1}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className={styles.chartFooter}>
              <div>
                <span>Starting accuracy</span>
                <strong>
                  {chartData.firstAccuracy.toFixed(1)}%
                </strong>
              </div>

              <div>
                <span>Latest accuracy</span>
                <strong>
                  {chartData.lastAccuracy.toFixed(1)}%
                </strong>
              </div>

              <div>
                <span>Overall movement</span>
                <strong
                  className={
                    ratingChange >= 0
                      ? styles.greenText
                      : styles.redText
                  }
                >
                  {ratingChange >= 0 ? "+" : ""}
                  {ratingChange.toFixed(1)} points
                </strong>
              </div>
            </div>
          </>
        ) : (
          <div className={styles.chartWrapper}>
            <p>
              Complete your first quiz to start seeing your
              performance trend here.
            </p>
          </div>
        )}
      </div>

      <div className={styles.progressCard}>
        <div className={styles.progressIcon}>✦</div>

        <div>
          <h3>Keep building your consistency!</h3>
          <p>
            Every quiz helps you identify your strengths and
            improve your exam preparation.
          </p>
        </div>
      </div>
    </section>
  );
}