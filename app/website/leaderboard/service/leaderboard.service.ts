
import api from "../../../services/api";

export type LeaderboardPeriod = "weekly" | "monthly" | "all-time";

export type LeaderboardExam =
  | "OVERALL"
  | "UPSC"
  | "SSC"
  | "BANKING"
  | "RAILWAY"
  | "STATE_PSC"
  | "DEFENCE"
  | "TEACHING";

export interface LeaderboardQuery {
  period?: LeaderboardPeriod;
  exam?: LeaderboardExam;
  page?: number;
  limit?: number;
  search?: string;
}

export interface LeaderboardOverview {
  totalStudents: number;
  quizzesAttempted: number;
  totalPoints: number;
}

export interface LeaderboardStudent {
  rank: number;
  userId: string;
  username: string;
  email: string;
  exam: string;
  points: number;
  quizzes: number;
  accuracy: number;
  streak: number;
}

export interface LeaderboardPagination {
  totalStudents: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface LeaderboardListResponse {
  success: boolean;
  message: string;
  data: LeaderboardStudent[];
  pagination: LeaderboardPagination;
}

const BASE_URL = "/leaderboard";

// Get leaderboard overview statistics.
export const getLeaderboardOverview = async (): Promise<LeaderboardOverview> => {
  const response = await api.get<ApiResponse<LeaderboardOverview>>(
    `${BASE_URL}/overview`
  );

  return response.data.data;
};

// Get top three students.
export const getTopThree = async (
  query: Pick<LeaderboardQuery, "period" | "exam">
): Promise<LeaderboardStudent[]> => {
  const response = await api.get<ApiResponse<LeaderboardStudent[]>>(
    `${BASE_URL}/top-three`,
    { params: query }
  );

  return response.data.data;
};

// Get paginated leaderboard.
export const getLeaderboard = async (
  query: LeaderboardQuery
): Promise<{
  rankings: LeaderboardStudent[];
  pagination: LeaderboardPagination;
}> => {
  const response = await api.get<LeaderboardListResponse>(
    BASE_URL,
    { params: query }
  );

  return {
    rankings: response.data.data,
    pagination: response.data.pagination,
  };
};

// Get logged-in user's rank.
export const getMyRank = async (
  query: Pick<LeaderboardQuery, "period" | "exam">
): Promise<LeaderboardStudent | null> => {
  const response = await api.get<ApiResponse<LeaderboardStudent | null>>(
    `${BASE_URL}/my-rank`,
    { params: query }
  );

  return response.data.data;
};
