
import api from "../../services/api";

// ==========================================
// TYPES
// ==========================================

export type ExamType =
  | "UPSC"
  | "SSC_CGL"
  | "SSC_CHSL"
  | "SSC_MTS"
  | "BANKING"
  | "RAILWAY";

export type QuestionCount = 5 | 10 | 20;
export type OptionValue = "A" | "B" | "C" | "D";

export interface QuizOption {
  value: OptionValue;
  text: string;
}

export interface QuizQuestion {
  questionId: string;
  question: string;
  options: QuizOption[];
  subject: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

export interface GenerateQuizPayload {
  exam: ExamType;
  questionCount: QuestionCount;
}

export interface GenerateQuizResponse {
  quizId: string;
  exam: ExamType;
  questionCount: number;
  questions: QuizQuestion[];
  expiresIn: number;
}

export interface CheckAnswerPayload {
  quizId: string;
  questionId: string;
  selectedAnswer: OptionValue;
}

export interface CheckAnswerResponse {
  isCorrect: boolean;
  correctAnswer: OptionValue;
  explanation: string;
}

// ==========================================
// QUIZ ATTEMPT TYPES
// ==========================================

export interface StartQuizAttemptResponse {
  attemptId: string;
  quizId: string;
  exam: ExamType;
  category: string;
  totalQuestions: number;
  startedAt: string;
  questions: {
    _id: string;
    question: string;
    options: QuizOption[];
    subject: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
  }[];
}

export interface SubmitAttemptPayload {
  answers: {
    questionId: string;
    selectedAnswers: OptionValue[];
  }[];
}

export interface QuizResult {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number;
  percentage: number;
  timeTaken?: number;
}

interface SubmitAttemptResponse {
  attemptId: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  score: number;
  accuracy: number;
  timeTaken: number;
  status: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ==========================================
// QUIZ SERVICE
// ==========================================

const quizService = {
  /**
   * Generate and persist a quiz.
   * POST /quiz/generate
   */
  generateQuiz: async (
    payload: GenerateQuizPayload
  ): Promise<GenerateQuizResponse> => {
    const response = await api.post<
      ApiResponse<GenerateQuizResponse>
    >("/quiz/generate", payload);

    return response.data.data;
  },

  /**
   * Start a persistent quiz attempt.
   * POST /quiz-attempts/start
   */
  startAttempt: async (
    quizId: string
  ): Promise<StartQuizAttemptResponse> => {
    const response = await api.post<
      ApiResponse<StartQuizAttemptResponse>
    >("/quiz-attempts/start", { quizId });

    return response.data.data;
  },

  /**
   * Check an individual answer.
   * Existing endpoint retained for compatibility.
   */
  checkAnswer: async (
    payload: CheckAnswerPayload
  ): Promise<CheckAnswerResponse> => {
    const response = await api.post<
      ApiResponse<CheckAnswerResponse>
    >("/quiz/check-answer", payload);

    return response.data.data;
  },

  /**
   * Submit and persist a quiz attempt.
   * POST /quiz-attempts/:attemptId/submit
   */
  submitAttempt: async (
    attemptId: string,
    payload: SubmitAttemptPayload
  ): Promise<QuizResult> => {
    const response = await api.post<
      ApiResponse<SubmitAttemptResponse>
    >(`/quiz-attempts/${attemptId}/submit`, payload);

    const result = response.data.data;

    return {
      totalQuestions: result.totalQuestions,
      attempted:
        result.correctAnswers + result.incorrectAnswers,
      correct: result.correctAnswers,
      wrong: result.incorrectAnswers,
      unanswered: result.unanswered,
      score: result.score,
      percentage: result.accuracy,
      timeTaken: result.timeTaken,
    };
  },
};

export default quizService;
