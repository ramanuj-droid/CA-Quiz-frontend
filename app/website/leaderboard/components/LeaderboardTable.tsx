"use client";

import { useMemo, useState } from "react";
import { Flame, ChevronLeft, ChevronRight,Trophy, Search,} from "lucide-react";

import { LEADERBOARD_DATA, CURRENT_USER_ID, LEADERBOARD_PAGE_SIZE,} from "../constants/leaderboard";

import styles from "./LeaderboardTable.module.scss";

interface LeaderboardTableProps {
  exam: string;
}

export default function LeaderboardTable({
  exam,
}: LeaderboardTableProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    return LEADERBOARD_DATA.filter((student) => {
      const matchesExam =
        exam === "overall" ||
        student.exam.toLowerCase().replace(/\s+/g, "-") === exam;

      const matchesSearch = student.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesExam && matchesSearch;
    });
  }, [exam, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / LEADERBOARD_PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * LEADERBOARD_PAGE_SIZE;

  const visibleStudents = filteredStudents.slice(
    startIndex,
    startIndex + LEADERBOARD_PAGE_SIZE
  );

  const currentUser = LEADERBOARD_DATA.find(
    (student) => student.id === CURRENT_USER_ID
  );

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

      {currentUser && (
        <div className={styles.currentUser}>
          <div className={styles.currentUserInfo}>
            <Trophy size={20} />
            <span>Your position</span>
          </div>

          <strong>
            #{filteredStudents.findIndex(
              (student) => student.id === CURRENT_USER_ID
            ) + 1 || "—"}
          </strong>

          <span>{currentUser.points.toLocaleString()} pts</span>
        </div>
      )}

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
            {visibleStudents.map((student, index) => {
              const rank = startIndex + index + 1;
              const isCurrentUser = student.id === CURRENT_USER_ID;

              return (
                <tr
                  key={student.id}
                  className={isCurrentUser ? styles.highlightRow : ""}
                >
                  <td className={styles.rank}>
                    {rank <= 3 ? (
                      <span className={styles.medal}>
                        {rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉"}
                      </span>
                    ) : (
                      `#${rank}`
                    )}
                  </td>

                  <td>
                    <div className={styles.student}>
                      <img src={student.avatar} alt={student.name} />
                      <strong>{student.name}</strong>
                      {isCurrentUser && (
                        <span className={styles.you}>You</span>
                      )}
                    </div>
                  </td>

                  <td>{student.exam}</td>

                  <td className={styles.points}>
                    {student.points.toLocaleString()}
                  </td>

                  <td>{student.quizzes}</td>

                  <td>
                    <div className={styles.accuracy}>
                      <span>{student.accuracy}%</span>
                      <div className={styles.progress}>
                        <span style={{ width: `${student.accuracy}%` }} />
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
              );
            })}

            {visibleStudents.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span>
          Showing {filteredStudents.length ? startIndex + 1 : 0}–
          {Math.min(startIndex + LEADERBOARD_PAGE_SIZE, filteredStudents.length)}
          {" "}of {filteredStudents.length} students
        </span>

        <div className={styles.pageControls}>
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage((prev) => prev - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <strong>{currentPage} / {totalPages}</strong>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
