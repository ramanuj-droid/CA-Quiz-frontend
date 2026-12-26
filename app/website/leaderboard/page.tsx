"use client";

import { useState } from "react";

import LeaderboardHero from "./components/LeaderboardHero";
import ExamSelector from "./components/ExamSelector";
import LeaderboardPodium from "./components/LeaderboardPodium";
import LeaderboardTable from "./components/LeaderboardTable";

import type { LeaderboardPeriod } from "./services/leaderboard.service";

import "./leader.scss";

export default function LeaderboardPage() {
  const [selectedExam, setSelectedExam] = useState("overall");

  const [period, setPeriod] =
    useState<LeaderboardPeriod>("weekly");

  return (
    <main className="leaderPage">
      <LeaderboardHero />

      <div className="leaderContent">
        <ExamSelector
          selectedExam={selectedExam}
          onExamChange={setSelectedExam}
        />

        <LeaderboardTable
          exam={selectedExam}
          period={period}
        />

        <LeaderboardPodium
          exam={selectedExam}
          period={period}
          onPeriodChange={setPeriod}
        />
      </div>
    </main>
  );
}