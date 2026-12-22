"use client";

import { useState } from "react";
import { Target, SlidersHorizontal, GraduationCap, CalendarDays,
  Tag, ChartNoAxesColumnIncreasing, Layers3, ChevronDown, Play,
} from "lucide-react";

import styles from "./QuizSetup.module.scss";

export interface QuizFilters {
  exam: string;
  period: string;
  topic: string;
  difficulty: string;
  questionCount: number;
}

interface QuizSetupProps {
  onStart?: (filters: QuizFilters) => void;
}

const EXAM_OPTIONS = [ "All Exams", "UPSC CSE", "SSC CGL", "SSC CHSL",
  "IBPS PO", "SBI PO", "Railway RRB", "State PSC", "Defence", "Teaching", "CUET",
];

const PERIOD_OPTIONS = [  "Today",  "Last 7 Days","Last 30 Days",  "Last 3 Months","Last 6 Months",  "Last 1 Year",];

const TOPIC_OPTIONS = [ "All Topics", "National Affairs", "International Affairs", "Economy", "Science & Technology",
  "Sports", "Awards & Honours", "Appointments", "Environment", "Government Schemes", "Important Days",
];

const DIFFICULTY_OPTIONS = [ "All Levels", "Easy", "Medium", "Hard",];

export default function QuizSetup({ onStart }: QuizSetupProps) {
  const [exam, setExam] = useState("All Exams");
  const [period, setPeriod] = useState("Last 7 Days");
  const [topic, setTopic] = useState("All Topics");
  const [difficulty, setDifficulty] = useState("All Levels");
  const [questionCount, setQuestionCount] = useState(10);

  const handleStart = () => {
    onStart?.({
      exam,
      period,
      topic,
      difficulty,
      questionCount,
    });
  };

  return (
    <section className={styles.quizSection}>
      <div className={styles.quizCard}>

        {/* Section Header */}
        <div className={styles.cardHeader}>
          <div className={styles.heading}>
            <Target size={34} strokeWidth={2.2} />
            <h2>Start a Current Affairs Quiz</h2>
          </div>

          <div className={styles.customizeBadge}>
            <SlidersHorizontal size={17} />
            <span>Customize your quiz with filters</span>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filtersGrid}>

          {/* Exam */}
          <div className={styles.filterGroup}>
            <label htmlFor="exam">
              <GraduationCap />
              <span>Select Exam</span>
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="exam"
                value={exam}
                onChange={(e) => setExam(e.target.value)}
              >
                {EXAM_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Time Period */}
          <div className={styles.filterGroup}>
            <label htmlFor="period">
              <CalendarDays />
              <span>Time Period</span>
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                {PERIOD_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Topic */}
          <div className={styles.filterGroup}>
            <label htmlFor="topic">
              <Tag />
              <span>Topic / Category</span>
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                {TOPIC_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Difficulty */}
          <div className={styles.filterGroup}>
            <label htmlFor="difficulty">
              <ChartNoAxesColumnIncreasing />
              <span>Difficulty</span>
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </div>
          </div>

          {/* Question Count */}
          <div className={styles.filterGroup}>
            <label>
              <Layers3 />
              <span>No. of Questions</span>
            </label>

            <div className={styles.questionSelector}>
              {[5, 10, 20].map((count) => (
                <button
                  key={count}
                  type="button"
                  className={
                    questionCount === count ? styles.selected : ""
                  }
                  onClick={() => setQuestionCount(count)}
                  aria-pressed={questionCount === count}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Start Button */}
        <div className={styles.startWrapper}>
          <button
            type="button"
            className={styles.startButton}
            onClick={handleStart}
          >
            <span>Start Quiz</span>
            <Play size={19} fill="currentColor" />
          </button>
        </div>

      </div>
    </section>
  );
}
