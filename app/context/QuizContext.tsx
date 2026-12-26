
"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import useQuiz from "../quiz/hooks/useQuiz";

type QuizContextType = ReturnType<typeof useQuiz>;

const QuizContext = createContext<QuizContextType | undefined>(
  undefined
);

interface QuizProviderProps {
  children: ReactNode;
}

export function QuizProvider({ children }: QuizProviderProps) {
  const quiz = useQuiz();

  return (
    <QuizContext.Provider value={quiz}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuizContext() {
  const context = useContext(QuizContext);

  if (context === undefined) {
    throw new Error(
      "useQuizContext must be used inside QuizProvider."
    );
  }

  return context;
}
