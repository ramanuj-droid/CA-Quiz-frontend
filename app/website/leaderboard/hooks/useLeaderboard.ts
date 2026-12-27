
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getLeaderboard,
  getLeaderboardOverview,
  getMyRank,
  getTopThree,
  type LeaderboardOverview,
  type LeaderboardPagination,
  type LeaderboardPeriod,
  type LeaderboardExam,
  type LeaderboardStudent,
} from "../service/leaderboard.service";

// ------------------------------------
// Overview Hook
// ------------------------------------

export const useLeaderboardOverview = () => {
  const [overview, setOverview] =
    useState<LeaderboardOverview | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getLeaderboardOverview();
      setOverview(data);
    } catch (err) {
      console.error("Leaderboard overview error:", err);
      setError("Failed to load leaderboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  return {
    overview,
    loading,
    error,
    refetch: fetchOverview,
  };
};

// ------------------------------------
// Top Three Hook
// ------------------------------------

export const useTopThree = (
  exam: LeaderboardExam = "OVERALL",
  period: LeaderboardPeriod = "weekly"
) => {
  const [students, setStudents] = useState<LeaderboardStudent[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTopThree = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getTopThree({ exam, period });

      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Top three leaderboard error:", err);
      setStudents([]);
      setError("Failed to load top students.");
    } finally {
      setLoading(false);
    }
  }, [exam, period]);

  useEffect(() => {
    fetchTopThree();
  }, [fetchTopThree]);

  return {
    students,
    loading,
    error,
    refetch: fetchTopThree,
  };
};

// ------------------------------------
// Full Leaderboard Hook
// ------------------------------------

export const useLeaderboard = (
  exam: LeaderboardExam = "OVERALL",
  period: LeaderboardPeriod = "all-time",
  page: number = 1,
  limit: number = 10,
  search: string = ""
) => {
  const [rankings, setRankings] = useState<LeaderboardStudent[]>([]);

  const [pagination, setPagination] =
    useState<LeaderboardPagination | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getLeaderboard({
        exam,
        period,
        page,
        limit,
        search,
      });

      setRankings(
        Array.isArray(data.rankings) ? data.rankings : []
      );

      setPagination(data.pagination);
    } catch (err) {
      console.error("Leaderboard fetch error:", err);
      setRankings([]);
      setPagination(null);
      setError("Failed to load leaderboard.");
    } finally {
      setLoading(false);
    }
  }, [exam, period, page, limit, search]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  return {
    rankings,
    pagination,
    loading,
    error,
    refetch: fetchLeaderboard,
  };
};

// ------------------------------------
// Current User Rank Hook
// ------------------------------------

export const useMyRank = (
  exam: LeaderboardExam = "OVERALL",
  period: LeaderboardPeriod = "all-time",
  enabled: boolean = false
) => {
  const [myRank, setMyRank] =
    useState<LeaderboardStudent | null>(null);

  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);

  const fetchMyRank = useCallback(async () => {
    // Never request personal rank when disabled.
    if (!enabled) {
      setMyRank(null);
      setLoading(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await getMyRank({ exam, period });

      setMyRank(data);
    } catch (err) {
      console.error("My leaderboard rank error:", err);

      setMyRank(null);
      setError("Failed to load your rank.");
    } finally {
      setLoading(false);
    }
  }, [exam, period, enabled]);

  useEffect(() => {
    fetchMyRank();
  }, [fetchMyRank]);

  return {
    myRank,
    loading,
    error,
    refetch: fetchMyRank,
  };
};
 
export default useLeaderboard;
