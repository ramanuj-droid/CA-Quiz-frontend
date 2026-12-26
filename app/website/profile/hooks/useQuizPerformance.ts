
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getMyPerformance,
  type QuizPerformance,
} from "../service/quizAttempt.service";

interface UseQuizPerformanceReturn {
  performance: QuizPerformance | null;
  loading: boolean;
  error: string | null;
  fetchPerformance: () => Promise<void>;
}

export const useQuizPerformance = (): UseQuizPerformanceReturn => {
  const [performance, setPerformance] =
    useState<QuizPerformance | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPerformance = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getMyPerformance();

      setPerformance(data);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to fetch performance statistics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPerformance();
  }, [fetchPerformance]);

  return {
    performance,
    loading,
    error,
    fetchPerformance,
  };
};
