
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getMyAttempts,
  type QuizAttempt,
  type QuizAttemptPagination,
} from "../service/quizAttempt.service";

interface UseQuizAttemptsReturn {
  attempts: QuizAttempt[];
  pagination: QuizAttemptPagination | null;
  loading: boolean;
  error: string | null;
  fetchAttempts: (page?: number, limit?: number) => Promise<void>;
}

export const useQuizAttempts = (
  initialPage = 1,
  initialLimit = 10
): UseQuizAttemptsReturn => {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [pagination, setPagination] =
    useState<QuizAttemptPagination | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAttempts = useCallback(
    async (page = initialPage, limit = initialLimit) => {
      try {
        setLoading(true);
        setError(null);

        const data = await getMyAttempts(page, limit);

        setAttempts(
          Array.isArray(data?.attempts) ? data.attempts : []
        );

        setPagination(data?.pagination ?? null);
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to fetch quiz attempts.";

        setAttempts([]);
        setPagination(null);
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [initialPage, initialLimit]
  );

  useEffect(() => {
    fetchAttempts();
  }, [fetchAttempts]);

  return {
    attempts,
    pagination,
    loading,
    error,
    fetchAttempts,
  };
};
