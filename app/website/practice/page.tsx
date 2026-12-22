import type { Metadata } from "next";

import PracticeSetup from "./components/PracticeSetup";
import PracticeByTopic from "./components/PracticeByTopic";
import QuickPractice from "./components/QuickPractice";

export const metadata: Metadata = {
  title: "Practice Current Affairs",
  description:
    "Practice current affairs questions by exam, topic and difficulty. Prepare for UPSC, SSC, Banking, Railway and other competitive exams.",
};

export default function PracticePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Part 1: Practice Setup */}
      <PracticeSetup />

      {/* Part 2: Practice by Topic */}
      <PracticeByTopic />

      {/* Part 3: Quick Practice */}
      <QuickPractice />
    </main>
  );
}