"use client";

import { useState } from "react";

import DailyCACategories from "./components/DailyCACategories";
import DailyNewsFeed from "./components/DailyNewsFeed";
import type { CACategory } from "./constants/ca";

import "./ca.scss";

export default function DailyCAPage() {
  const [category, setCategory] =
    useState<CACategory>("national");

  return (
    <main className="dailyCA-page">
      <div className="dailyCA-layout">
        {/* Category Navigation */}
        <DailyCACategories
          activeCategory={category}
          onCategoryChange={(value) =>
            setCategory(value as CACategory)
          }
        />

        {/* Live News Feed */}
        <DailyNewsFeed category={category} />
      </div>
    </main>
  );
}