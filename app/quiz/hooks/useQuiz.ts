
"use client";

import { useCallback, useState } from "react";

import quizService, {
  type ExamType,
  type QuestionCount,
  type QuizResult,
  type QuizQuestion,
  type OptionValue,
  type CheckAnswerResponse,
} from "../services/quiz.services";

interface QuizState {
  quizId: string | null;
  exam: ExamType | null;
  questionCount: QuestionCount | null;
  questions: QuizQuestion[];
  selectedAnswers: Record<string, OptionValue | null>;
  result: QuizResult | null;
}

const INITIAL_STATE: QuizState = {
  quizId: null,
  exam: null,
  questionCount: null,
  questions: [],
  selectedAnswers: {},
  result: null,
};

export const useQuiz = () => {
  const [quizState, setQuizState] = useState<QuizState>(INITIAL_STATE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Generate a new quiz.
   * Backend: POST /quiz/generate
   */
  const generateQuiz = useCallback(
    async (exam: ExamType, questionCount: QuestionCount) => {
      try {
        setIsGenerating(true);
        setError(null);

        setQuizState(INITIAL_STATE);

        const response = await quizService.generateQuiz({
          exam,
          questionCount,
        });

        const initialAnswers: Record<string, OptionValue | null> = {};

        response.questions.forEach((question) => {
          initialAnswers[question.questionId] = null;
        });

        setQuizState({
          quizId: response.quizId,
          exam: response.exam,
          questionCount: response.questionCount,
          questions: response.questions,
          selectedAnswers: initialAnswers,
          result: null,
        });

        return response;
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to generate quiz. Please try again.";

        setError(message);
        throw err;
      } finally {
        setIsGenerating(false);
      }
    },
    []
  );

  /**
   * Select an answer.
   */
  const selectAnswer = useCallback(
    (questionId: string, answer: OptionValue) => {
      setQuizState((previous) => {
        if (!previous.questions.some((q) => q.questionId === questionId)) {
          return previous;
        }

        return {
          ...previous,
          selectedAnswers: {
            ...previous.selectedAnswers,
            [questionId]: answer,
          },
        };
      });
    },
    []
  );

  /**
   * Check an answer using the backend.
   * Backend: POST /quiz/check-answer
   */
  const checkAnswer = useCallback(
    async (
      questionId: string,
      selectedAnswer: OptionValue
    ): Promise<CheckAnswerResponse> => {
      try {
        if (!quizState.quizId) {
          throw new Error("No active quiz found.");
        }

        const questionExists = quizState.questions.some(
          (question) => question.questionId === questionId
        );

        if (!questionExists) {
          throw new Error("Invalid question.");
        }

        setIsCheckingAnswer(true);
        setError(null);

        const response = await quizService.checkAnswer({
          quizId: quizState.quizId,
          questionId,
          selectedAnswer,
        });

        return response;
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to check your answer. Please try again.";

        setError(message);
        throw err;
      } finally {
        setIsCheckingAnswer(false);
      }
    },
    [quizState.quizId, quizState.questions]
  );

  /**
   * Clear an answer.
   */
  const clearAnswer = useCallback((questionId: string) => {
    setQuizState((previous) => {
      if (!previous.questions.some((q) => q.questionId === questionId)) {
        return previous;
      }

      return {
        ...previous,
        selectedAnswers: {
          ...previous.selectedAnswers,
          [questionId]: null,
        },
      };
    });
  }, []);

  /**
   * Submit quiz answers.
   * Backend: POST /quiz/submit
   */
  const submitQuiz = useCallback(async () => {
    try {
      if (!quizState.quizId) {
        throw new Error("No active quiz found. Please generate a quiz first.");
      }

      if (quizState.questions.length === 0) {
        throw new Error("No questions available to submit.");
      }

      setIsSubmitting(true);
      setError(null);

      const answers = quizState.questions.map((question) => ({
        questionId: question.questionId,
        selectedAnswer:
          quizState.selectedAnswers[question.questionId] ?? null,
      }));

      const result = await quizService.submitQuiz({
        quizId: quizState.quizId,
        answers,
      });

      setQuizState((previous) => ({
        ...previous,
        result,
      }));

      return result;
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to submit quiz. Please try again.";

      setError(message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [quizState]);

  /**
   * Reset the current quiz state.
   */
  const resetQuiz = useCallback(() => {
    setQuizState(INITIAL_STATE);
    setError(null);
    setIsGenerating(false);
    setIsSubmitting(false);
    setIsCheckingAnswer(false);
  }, []);

  const answeredCount = Object.values(
    quizState.selectedAnswers
  ).filter((answer) => answer !== null).length;

  const unansweredCount =
    quizState.questions.length - answeredCount;

  const currentQuiz = quizState.questions.length > 0;

  return {
    // Quiz data
    quizId: quizState.quizId,
    exam: quizState.exam,
    questionCount: quizState.questionCount,
    questions: quizState.questions,
    selectedAnswers: quizState.selectedAnswers,
    result: quizState.result,

    // Loading and error states
    isGenerating,
    isSubmitting,
    isCheckingAnswer,
    error,

    // Progress
    answeredCount,
    unansweredCount,
    totalQuestions: quizState.questions.length,
    currentQuiz,
    isCompleted: quizState.result !== null,

    // Actions
    generateQuiz,
    selectAnswer,
    checkAnswer,
    clearAnswer,
    submitQuiz,
    resetQuiz,
  };
};

export default useQuiz;
