
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAllDailyCA,
  type DailyCAArticle,
  type DailyCAFilters,
  type DailyCAListResponse,
} from "../services/dailyCA.service";

interface UseDailyCAOptions {
  category?: string;
  search?: string;
  autoFetch?: boolean;
}

export const useDailyCA = (
  options: UseDailyCAOptions = {}
) => {
  const {
    category,
    search,
    autoFetch = true,
  } = options;

  const [articles, setArticles] = useState<DailyCAArticle[]>([]);

  const [pagination, setPagination] =
    useState<DailyCAListResponse["pagination"] | null>(null);

  const [pageTokens, setPageTokens] = useState<(string | null)[]>([
    null,
  ]);

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = useCallback(
    async (token: string | null = null) => {
      try {
        setLoading(true);
        setError(null);

        const result = await getAllDailyCA({
          category,
          q: search,
          page: token ?? undefined,
        });

        setArticles(result.articles);
        setPagination(result.pagination);

        return result;
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to fetch current affairs.";

        setError(message);
        setArticles([]);
        setPagination(null);

        return null;
      } finally {
        setLoading(false);
      }
    },
    [category, search]
  );

  // Initial fetch and refetch when filters change
  useEffect(() => {
    if (!autoFetch) return;

    setPage(1);
    setPageTokens([null]);

    void fetchArticles(null);
  }, [autoFetch, fetchArticles]);

  // Next page using NewsData.io cursor
  const nextPage = async () => {
    if (loading || !pagination?.hasNextPage || !pagination.nextPage) {
      return;
    }

    const token = pagination.nextPage;
    const result = await fetchArticles(token);

    if (result) {
      setPageTokens((previous) => [...previous, token]);
      setPage((previous) => previous + 1);
    }
  };

  // Previous page using saved cursor
  const previousPage = async () => {
    if (loading || page <= 1) return;

    const previousToken = pageTokens[page - 2];

    const result = await fetchArticles(previousToken);

    if (result) {
      setPage((previous) => previous - 1);
      setPageTokens((previous) => previous.slice(0, -1));
    }
  };

  // Refresh current page
  const refreshArticles = async () => {
    const currentToken = pageTokens[page - 1] ?? null;
    return fetchArticles(currentToken);
  };

  return {
    articles,
    pagination,
    page,

    loading,
    error,

    fetchArticles,
    refreshArticles,

    nextPage,
    previousPage,
  };
};

export default useDailyCA;
