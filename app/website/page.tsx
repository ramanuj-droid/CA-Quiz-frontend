
import Hero from "./components/Hero";
import QuizSetup from "./components/QuizSetup";
import PopularExams from "./components/PopularExams";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <Hero />

      {/* Upcoming Sections */}
      <div className="w-full">
        <QuizSetup />
        <PopularExams />

        {/* Feature Highlights will come here */}
      </div>
    </main>
  );
}
