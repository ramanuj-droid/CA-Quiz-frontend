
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
  attemptId: string | null;
  exam: ExamType | null;
  questionCount: QuestionCount | null;
  questions: QuizQuestion[];
  selectedAnswers: Record<string, OptionValue | null>;
  result: QuizResult | null;
}

const INITIAL_STATE: QuizState = {
  quizId: null,
  attemptId: null,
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
   * Generate quiz and automatically start a persistent attempt.
   *
   * 1. POST /quiz/generate
   * 2. POST /quiz-attempts/start
   */
  const generateQuiz = useCallback(
    async (exam: ExamType, questionCount: QuestionCount) => {
      try {
        setIsGenerating(true);
        setError(null);
        setQuizState(INITIAL_STATE);

        // Generate and persist quiz.
        const generatedQuiz = await quizService.generateQuiz({
          exam,
          questionCount,
        });

        // Start persistent attempt.
        const attempt = await quizService.startAttempt(
          generatedQuiz.quizId
        );

        // Use question IDs returned by the attempt endpoint.
        const questions: QuizQuestion[] = attempt.questions.map(
          (question) => ({
            questionId: question._id,
            question: question.question,
            options: question.options,
            subject: question.subject,
            difficulty: question.difficulty,
          })
        );

        const initialAnswers: Record<
          string,
          OptionValue | null
        > = {};

        questions.forEach((question) => {
          initialAnswers[question.questionId] = null;
        });

        setQuizState({
          quizId: generatedQuiz.quizId,
          attemptId: attempt.attemptId,
          exam: generatedQuiz.exam,
          questionCount: generatedQuiz.questionCount,
          questions,
          selectedAnswers: initialAnswers,
          result: null,
        });

        return {
          ...generatedQuiz,
          questions,
          attemptId: attempt.attemptId,
        };
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to generate and start quiz. Please try again.";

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
        if (
          !previous.questions.some(
            (question) => question.questionId === questionId
          )
        ) {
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
   * Check an individual answer.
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

        return await quizService.checkAnswer({
          quizId: quizState.quizId,
          questionId,
          selectedAnswer,
        });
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
      if (
        !previous.questions.some(
          (question) => question.questionId === questionId
        )
      ) {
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
   * Submit and persist the quiz attempt.
   *
   * POST /quiz-attempts/:attemptId/submit
   */
  const submitQuiz = useCallback(async () => {
    try {
      if (!quizState.quizId || !quizState.attemptId) {
        throw new Error(
          "No active quiz attempt found. Please generate a quiz first."
        );
      }

      if (quizState.questions.length === 0) {
        throw new Error("No questions available to submit.");
      }

      setIsSubmitting(true);
      setError(null);

      const answers = quizState.questions.map((question) => {
        const selectedAnswer =
          quizState.selectedAnswers[question.questionId];

        return {
          questionId: question.questionId,
          selectedAnswers: selectedAnswer
            ? [selectedAnswer]
            : [],
        };
      });

      const result = await quizService.submitAttempt(
        quizState.attemptId,
        { answers }
      );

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
   * Reset current quiz.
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
    attemptId: quizState.attemptId,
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
