
"use client";

import { useState } from "react";
import {
  Newspaper,
  Globe2,
  ChartNoAxesCombined,
  FlaskConical,
  Trophy,
} from "lucide-react";
import styles from "./DailyCACategories.module.scss";

export const CATEGORIES = [
  { label: "National Affairs", value: "national", icon: Newspaper },
  { label: "International Affairs", value: "international", icon: Globe2 },
  { label: "Economy", value: "economy", icon: ChartNoAxesCombined },
  { label: "Science & Technology", value: "science", icon: FlaskConical },
  { label: "Sports", value: "sports", icon: Trophy },
];

interface DailyCACategoriesProps {
  onCategoryChange?: (category: string) => void;
}

export default function DailyCACategories({
  onCategoryChange,
}: DailyCACategoriesProps) {
  const [activeCategory, setActiveCategory] = useState("national");

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <section className={styles.section}>
      <div className={styles.categoryBar}>
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.value;

          return (
            <button
              key={category.value}
              type="button"
              className={`${styles.categoryTab} ${
                isActive ? styles.active : ""
              }`}
              onClick={() => handleCategoryChange(category.value)}
              aria-pressed={isActive}
            >
              <Icon />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
