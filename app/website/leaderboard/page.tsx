
"use client";

import { useState } from "react";

import LeaderboardHero from "./components/LeaderboardHero";
import ExamSelector from "./components/ExamSelector";
import LeaderboardPodium from "./components/LeaderboardPodium";
import LeaderboardTable from "./components/LeaderboardTable";

import "./leader.scss";

export default function LeaderboardPage() {
  const [selectedExam, setSelectedExam] = useState("overall");

  return (
    <main className="leaderPage">
      {/* Section 1: Leaderboard overview */}
      <LeaderboardHero />

      <div className="leaderContent">
        {/* Section 2: Exam selection */}
        <ExamSelector
          selectedExam={selectedExam}
          onExamChange={setSelectedExam}
        />

        {/* Section 3: Complete rankings */}
        <LeaderboardTable exam={selectedExam} />

        {/* Section 4: Top performers and your rank */}
        <LeaderboardPodium exam={selectedExam} />
      </div>
    </main>
  );
}
