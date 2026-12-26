
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Bookmark,
  CalendarDays,
  Tag,
  ArrowRight,
  Newspaper,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { CACategory } from "../constants/ca";
import { useDailyCA } from "../hooks/useDailyCA";

import styles from "./DailyNewsFeed.module.scss";

interface DailyNewsFeedProps {
  category?: CACategory;
}

const CATEGORY_LABELS: Record<string, string> = {
  business: "Business",
  politics: "Politics",
  technology: "Technology",
  science: "Science",
  environment: "Environment",
  education: "Education",
  health: "Health",
  sports: "Sports",
  entertainment: "Entertainment",
  world: "International",
  top: "Top News",
};

const formatDate = (date: string) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatCategory = (categories: string[]) => {
  if (!categories?.length) return "General";

  return categories
    .map(
      (category) =>
        CATEGORY_LABELS[category.toLowerCase()] ??
        category.replace(/_/g, " ")
    )
    .join(", ");
};

export default function DailyNewsFeed({
  category,
}: DailyNewsFeedProps) {
  const [bookmarkedArticles, setBookmarkedArticles] =
    useState<string[]>([]);

  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    );
  }, []);

  const {
    articles,
    pagination,
    page,
    loading,
    error,
    nextPage,
    previousPage,
  } = useDailyCA({
    category: category ? String(category) : undefined,
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedArticles((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.feedHeader}>
          <div className={styles.feedTitle}>
            <CalendarDays />

            <h2>Today's Current Affairs</h2>

            <span className={styles.dateBadge}>
              {today || "Today's Updates"}
            </span>
          </div>
        </div>

        <div className={styles.newsList}>
          {loading ? (
            <div className={styles.emptyState}>
              <Newspaper />
              <h3>Loading current affairs...</h3>
              <p>
                Please wait while we fetch the latest articles.
              </p>
            </div>
          ) : error ? (
            <div className={styles.emptyState}>
              <Newspaper />
              <h3>Unable to load current affairs</h3>
              <p>{error}</p>
            </div>
          ) : articles.length > 0 ? (
            articles.map((article) => {
              const isBookmarked =
                bookmarkedArticles.includes(article.articleId);

              const articleCategory =
                article.category?.[0]?.toLowerCase() ?? "other";

              return (
                <article
                  key={article.articleId}
                  className={styles.newsCard}
                >
                  <div className={styles.imageWrapper}>
                    {article.imageUrl ? (
                      <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        unoptimized
                        sizes="(max-width: 700px) 100vw, 300px"
                        className={styles.newsImage}
                      />
                    ) : (
                      <div className={styles.imagePlaceholder}>
                        <Newspaper />
                      </div>
                    )}
                  </div>

                  <div className={styles.newsContent}>
                    <div className={styles.newsTop}>
                      <span
                        className={`${styles.categoryBadge} ${
                          styles[articleCategory] ?? ""
                        }`}
                      >
                        {formatCategory(article.category)}
                      </span>

                      <button
                        type="button"
                        className={`${
                          styles.bookmarkButton
                        } ${
                          isBookmarked
                            ? styles.bookmarked
                            : ""
                        }`}
                        onClick={() =>
                          toggleBookmark(article.articleId)
                        }
                        aria-label={
                          isBookmarked
                            ? "Remove bookmark"
                            : "Bookmark article"
                        }
                        aria-pressed={isBookmarked}
                      >
                        <Bookmark
                          fill={
                            isBookmarked
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>
                    </div>

                    <h3 className={styles.newsTitle}>
                      {article.title}
                    </h3>

                    <p className={styles.summary}>
                      {article.description ||
                        "Read the original source for more information."}
                    </p>

                    <div className={styles.newsMeta}>
                      <span>
                        <CalendarDays />
                        {formatDate(article.publishedAt)}
                      </span>

                      <span className={styles.metaDivider} />

                      <span className={styles.examTags}>
                        <Tag />
                        {article.sourceName}
                      </span>
                    </div>
                  </div>

                  <div className={styles.detailsWrapper}>
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.detailsButton}
                    >
                      See Details
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              );
            })
          ) : (
            <div className={styles.emptyState}>
              <Newspaper />
              <h3>No current affairs found</h3>
              <p>
                No articles are currently available in this category.
              </p>
            </div>
          )}
        </div>

        {!loading && !error && articles.length > 0 && (
          <div className={styles.loadMoreWrapper}>
            <button
              type="button"
              className={styles.loadMoreButton}
              onClick={previousPage}
              disabled={page <= 1}
            >
              <ChevronLeft />
              Previous
            </button>

            <span className={styles.pageInfo}>
              Page {page}
            </span>

            <button
              type="button"
              className={styles.loadMoreButton}
              onClick={nextPage}
              disabled={!pagination?.hasNextPage}
            >
              Next
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}