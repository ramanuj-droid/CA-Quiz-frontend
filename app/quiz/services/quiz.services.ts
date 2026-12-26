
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

export interface SubmitQuizPayload {
  quizId: string;
  answers: {
    questionId: string;
    selectedAnswer: OptionValue | null;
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
   * Generate a new public quiz.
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
   * Check an individual answer.
   * POST /quiz/check-answer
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
   * Submit answers for an existing quiz.
   * POST /quiz/submit
   */
  submitQuiz: async (
    payload: SubmitQuizPayload
  ): Promise<QuizResult> => {
    const response = await api.post<
      ApiResponse<QuizResult>
    >("/quiz/submit", payload);

    return response.data.data;
  },
};

export default quizService;
