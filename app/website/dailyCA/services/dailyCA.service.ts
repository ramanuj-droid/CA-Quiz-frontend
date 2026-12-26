
import api from "../../../services/api";

export interface DailyCAArticle {
  articleId: string;
  title: string;
  description: string;
  imageUrl: string | null;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string;
  category: string[];
}

export interface DailyCAFilters {
  category?: string;
  q?: string;
  page?: string;
}

export interface DailyCAPagination {
  currentPage: number;
  nextPage: string | null;
  hasNextPage: boolean;
}

export interface DailyCAListResponse {
  articles: DailyCAArticle[];
  pagination: DailyCAPagination;
}

// Fetch live Daily CA news
export const getAllDailyCA = async (
  filters: DailyCAFilters = {}
): Promise<DailyCAListResponse> => {
  const response = await api.get("/daily-ca", {
    params: {
      category: filters.category,
      q: filters.q,
      page: filters.page,
    },
  });

  return {
    articles: Array.isArray(response.data.data)
      ? response.data.data
      : [],

    pagination: response.data.pagination ?? {
      currentPage: 1,
      nextPage: null,
      hasNextPage: false,
    },
  };
};
