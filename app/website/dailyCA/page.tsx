
"use client";

import { useState } from "react";

import DailyCACategories from "./components/DailyCACategories";
import DailyNewsFeed from "./components/DailyNewsFeed";
import type { CACategory } from "./constants/ca";

export default function DailyCAPage() {
  const [category, setCategory] = useState<CACategory>("national");

  return (
    <main className="min-h-screen bg-white">
      {/* Section 1: Category Navigation */}
      <DailyCACategories onCategoryChange={setCategory} />

      {/* Section 2: Daily News Feed */}
      <DailyNewsFeed category={category} />
    </main>
  );
}
