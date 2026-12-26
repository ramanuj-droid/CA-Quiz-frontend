
"use client";

import { useRouter } from "next/navigation";

import Hero from "./components/Hero";
import QuizSetup from "./components/QuizSetup";
import PopularExams from "./components/PopularExams";

import { useQuizContext } from "../context/QuizContext";

import type { QuizFilters } from "./components/QuizSetup";

export default function HomePage() {
  const router = useRouter();

  const { generateQuiz } = useQuizContext();

  const handleStartQuiz = async (filters: QuizFilters) => {
    await generateQuiz(
      filters.exam,
      filters.questionCount
    );

    router.push("/quiz");
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <Hero />

      {/* Upcoming Sections */}
      <div className="w-full">
        <QuizSetup onStart={handleStartQuiz} />

        <PopularExams />

        {/* Feature Highlights will come here */}
      </div>
    </main>
  );
}
