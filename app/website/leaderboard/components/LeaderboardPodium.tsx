"use client";

import { CalendarDays, TrendingUp } from "lucide-react";
import { useMyRank, useTopThree,} from "../hooks/useLeaderboard";
import { useAuth } from "../../../context/AuthContext";
import type {  LeaderboardExam,  LeaderboardPeriod,} from "../service/leaderboard.service";
import styles from "./LeaderboardPodium.module.scss";

interface LeaderboardPodiumProps {
  exam: string;
  period: LeaderboardPeriod;
  onPeriodChange: (period: LeaderboardPeriod) => void;
}

const PERIODS: {
  id: LeaderboardPeriod;
  label: string;
}[] = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "all-time", label: "All-time" },
];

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

const formatPoints = (points: number) =>
  new Intl.NumberFormat("en-IN").format(points);

const getInitials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

export default function LeaderboardPodium({
  exam,
  period,
  onPeriodChange,
}: LeaderboardPodiumProps) {
  const selectedExam =
    EXAM_MAP[exam.toLowerCase()] || "OVERALL";

  // Existing authentication context.
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const { students, loading, error, refetch: refetchTopThree, } = useTopThree(selectedExam, period);

  // Only fetch personal rank after authentication is resolved.
  const {
    myRank,
    loading: myRankLoading,
    error: myRankError,
    refetch: refetchMyRank,
  } = useMyRank(
    selectedExam,
    period,
    !authLoading && isAuthenticated
  );

  // Podium order: second, first, third.
  const podiumOrder = [2, 1, 3];

  const podiumStudents = podiumOrder
    .map((rank) =>
      students.find((student) => student.rank === rank)
    )
    .filter((student) => student !== undefined);

  const handleRetry = () => {
    refetchTopThree();

    if (isAuthenticated) {
      refetchMyRank();
    }
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.periodTabs}>
        {PERIODS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              period === item.id
                ? styles.active
                : styles.periodButton
            }
            onClick={() => onPeriodChange(item.id)}
            aria-pressed={period === item.id}
          >
            <CalendarDays size={17} />
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.podium}>
        {loading ? (
          <p>Loading top students...</p>
        ) : error ? (
          <div>
            <p>{error}</p>
            <button type="button" onClick={handleRetry}>
              Try again
            </button>
          </div>
        ) : podiumStudents.length === 0 ? (
          <p>No leaderboard records available yet.</p>
        ) : (
          podiumStudents.map((student) => (
            <div
              key={student.userId}
              className={`${styles.student} ${
                student.rank === 1 ? styles.first : ""
              }`}
            >
              <div className={styles.avatarWrapper}>
                <span className={styles.crown}>
                  {student.rank === 1 ? "👑" : "♛"}
                </span>

                <div
                  className={styles.userAvatar}
                  role="img"
                  aria-label={student.username}
                >
                  {getInitials(student.username)}
                </div>

                <span className={styles.rank}>
                  {student.rank}
                </span>
              </div>

              <h3>{student.username}</h3>

              <p>
                {formatPoints(student.points)} <span>pts</span>
              </p>
            </div>
          ))
        )}
      </div>

      <div className={styles.myRank}>
        <div className={styles.userAvatar}>
          {myRank ? getInitials(myRank.username) : "?"}
        </div>

        {authLoading ? (
          <div className={styles.rankInfo}>
            <span>Your Rank</span>
            <strong>Checking session...</strong>
          </div>
        ) : !isAuthenticated ? (
          <div className={styles.rankInfo}>
            <span>Your Rank</span>
            <strong>Login to see your rank</strong>
          </div>
        ) : myRankLoading ? (
          <div className={styles.rankInfo}>
            <span>Your Rank</span>
            <strong>Loading...</strong>
          </div>
        ) : myRankError ? (
          <div className={styles.rankInfo}>
            <span>Your Rank</span>
            <strong>Unavailable</strong>
          </div>
        ) : myRank ? (
          <>
            <div className={styles.rankInfo}>
              <span>Your Rank</span>
              <strong>#{myRank.rank}</strong>
            </div>

            <div className={styles.points}>
              <strong>{formatPoints(myRank.points)}</strong>
              <span>pts</span>
            </div>

            <div className={styles.improvement}>
              <TrendingUp size={15} />
              <strong>{myRank.streak}</strong>
              <span>day streak</span>
            </div>
          </>
        ) : (
          <div className={styles.rankInfo}>
            <span>Your Rank</span>
            <strong>Not ranked</strong>
          </div>
        )}
      </div>

      {isAuthenticated && myRankError && (
        <button type="button" onClick={refetchMyRank}>
          Retry loading your rank
        </button>
      )}
    </section>
  );
}