
import api from "../../../services/api";

// Types
export interface QuizAttempt {
  _id: string;
  user: string | null;
  guestSessionId?: string | null;

  quiz: {
    _id: string;
    exam: string;
    questionCount?: number;
  } | null;

  exam: string;
  category: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  score: number;
  accuracy: number;
  startedAt: string;
  completedAt?: string;
  timeTaken: number;
  status: "IN_PROGRESS" | "COMPLETED" | "ABANDONED";
  createdAt: string;
  updatedAt: string;
}

export interface QuizPerformance {
  totalAttempts: number;
  totalQuestions: number;
  correctAnswers: number;
  totalPoints: number;
  averageAccuracy: number;
}

export interface QuizAttemptPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QuizAttemptsResponse {
  attempts: QuizAttempt[];
  pagination: QuizAttemptPagination;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface AttemptsApiResponse extends ApiResponse<QuizAttempt[]> {
  pagination: QuizAttemptPagination;
}

// Get logged-in user's quiz attempts
export const getMyAttempts = async (
  page = 1,
  limit = 10
): Promise<QuizAttemptsResponse> => {
  const response = await api.get<AttemptsApiResponse>(
    "/quiz-attempts/my",
    {
      params: { page, limit },
    }
  );

  return {
    attempts: Array.isArray(response.data.data)
      ? response.data.data
      : [],
    pagination: response.data.pagination,
  };
};

// Get logged-in user's performance statistics
export const getMyPerformance = async (): Promise<QuizPerformance> => {
  const response = await api.get<ApiResponse<QuizPerformance>>(
    "/quiz-attempts/performance"
  );

  return response.data.data;
};

// Get individual quiz attempt details
export const getQuizAttemptById = async (
  attemptId: string
) => {
  const response = await api.get<ApiResponse<unknown>>(
    `/quiz-attempts/${attemptId}`
  );

  return response.data.data;
};
