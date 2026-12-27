"use client";

import { useEffect, useState } from "react";
import {  Flame,ChevronLeft,  ChevronRight,  Search,} from "lucide-react";

import { useLeaderboard } from "../hooks/useLeaderboard";
import type {
  LeaderboardExam,
  LeaderboardPeriod,
} from "../service/leaderboard.service";

import styles from "./LeaderboardTable.module.scss";

interface LeaderboardTableProps {
  exam: string;
  period: LeaderboardPeriod;
}

const PAGE_SIZE = 10;

const EXAM_MAP: Record<string, LeaderboardExam> = {
  overall: "OVERALL",
  upsc: "UPSC",
  ssc: "SSC",
  banking: "BANKING",
  railway: "RAILWAY",
  "state-psc": "STATE_PSC",
  defence: "DEFENCE",
  teaching: "TEACHING",
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export default function LeaderboardTable({
  exam,
  period,
}: LeaderboardTableProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const selectedExam =
    EXAM_MAP[exam.toLowerCase()] || "OVERALL";

  const {
    rankings,
    pagination,
    loading,
    error,
    refetch,
  } = useLeaderboard(
    selectedExam,
    period,
    page,
    PAGE_SIZE,
    search
  );

  useEffect(() => {
    setPage(1);
  }, [exam, period]);

  const totalPages = Math.max(1, pagination?.totalPages || 1);
  const currentPage = Math.min(page, totalPages);

  const totalStudents = pagination?.totalStudents || 0;

  const startIndex =
    totalStudents > 0 ? (currentPage - 1) * PAGE_SIZE : 0;

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2>Top Rankings</h2>
          <p>See how you compare with other aspirants</p>
        </div>

        <div className={styles.searchBox}>
          <Search size={17} />

          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Exam</th>
              <th>Points</th>
              <th>Quizzes</th>
              <th>Accuracy</th>
              <th>Streak</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  Loading leaderboard...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  <p>{error}</p>
                  <button type="button" onClick={refetch}>
                    Try again
                  </button>
                </td>
              </tr>
            ) : rankings.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  No students found.
                </td>
              </tr>
            ) : (
              rankings.map((student) => (
                <tr key={student.userId}>
                  <td className={styles.rank}>
                    {student.rank <= 3 ? (
                      <span className={styles.medal}>
                        {student.rank === 1
                          ? "🥇"
                          : student.rank === 2
                            ? "🥈"
                            : "🥉"}
                      </span>
                    ) : (
                      `#${student.rank}`
                    )}
                  </td>

                  <td>
                    <div className={styles.student}>
                      <div className={styles.userAvatar}>
                        {getInitials(student.username)}
                      </div>

                      <strong>{student.username}</strong>
                    </div>
                  </td>

                  <td>{student.exam.replace(/_/g, " ")}</td>

                  <td className={styles.points}>
                    {formatNumber(student.points)}
                  </td>

                  <td>{student.quizzes}</td>

                  <td>
                    <div className={styles.accuracy}>
                      <span>{student.accuracy}%</span>

                      <div className={styles.progress}>
                        <span
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, student.accuracy)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className={styles.streak}>
                      <Flame size={16} />
                      {student.streak} days
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span>
          Showing{" "}
          {loading || totalStudents === 0 ? 0 : startIndex + 1}–
          {loading
            ? 0
            : Math.min(
                startIndex + rankings.length,
                totalStudents
              )}{" "}
          of {loading ? 0 : totalStudents} students
        </span>

        <div className={styles.pageControls}>
          <button
            type="button"
            disabled={loading || currentPage <= 1}
            onClick={() =>
              setPage((prev) => Math.max(1, prev - 1))
            }
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <strong>
            {currentPage} / {totalPages}
          </strong>

          <button
            type="button"
            disabled={loading || currentPage >= totalPages}
            onClick={() =>
              setPage((prev) =>
                Math.min(totalPages, prev + 1)
              )
            }
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}