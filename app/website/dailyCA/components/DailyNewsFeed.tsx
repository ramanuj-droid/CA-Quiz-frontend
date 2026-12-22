"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, CalendarDays, Tag, ArrowRight, Newspaper,} from "lucide-react";

import { CA_NEWS, CA_PAGE_SIZE, type CACategory,} from "../constants/ca";

import styles from "./DailyNewsFeed.module.scss";

interface DailyNewsFeedProps {
  category?: CACategory;
}

export default function DailyNewsFeed({
  category = "national",
}: DailyNewsFeedProps) {
  const [visibleCount, setVisibleCount] = useState(CA_PAGE_SIZE);
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>([]);

  const filteredArticles = useMemo(
    () => CA_NEWS.filter((article) => article.category === category),
    [category]
  );

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const hasMore = visibleCount < filteredArticles.length;

  const toggleBookmark = (id: string) => {
    setBookmarkedArticles((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleLoadMore = () => {
    setVisibleCount((previous) => previous + CA_PAGE_SIZE);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.feedHeader}>
          <div className={styles.feedTitle}>
            <CalendarDays />
            <h2>Today's Current Affairs</h2>
            <span className={styles.dateBadge}>21 Dec 2026</span>
          </div>
        </div>

        <div className={styles.newsList}>
          {visibleArticles.length > 0 ? (
            visibleArticles.map((article) => {
              const isBookmarked = bookmarkedArticles.includes(article.id);

              return (
                <article key={article.id} className={styles.newsCard}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 700px) 100vw, 300px"
                      className={styles.newsImage}
                    />
                  </div>

                  <div className={styles.newsContent}>
                    <div className={styles.newsTop}>
                      <span
                        className={`${styles.categoryBadge} ${
                          styles[article.category]
                        }`}
                      >
                        {article.categoryLabel}
                      </span>

                      <button
                        type="button"
                        className={`${styles.bookmarkButton} ${
                          isBookmarked ? styles.bookmarked : ""
                        }`}
                        onClick={() => toggleBookmark(article.id)}
                        aria-label={
                          isBookmarked
                            ? "Remove bookmark"
                            : "Bookmark article"
                        }
                        aria-pressed={isBookmarked}
                      >
                        <Bookmark
                          fill={isBookmarked ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <h3 className={styles.newsTitle}>
                      {article.title}
                    </h3>

                    <p className={styles.summary}>
                      {article.summary}
                    </p>

                    <div className={styles.newsMeta}>
                      <span>
                        <CalendarDays />
                        {article.publishedAt}
                      </span>

                      <span className={styles.metaDivider} />

                      <span className={styles.examTags}>
                        <Tag />
                        {article.exams.join(" · ")}
                      </span>
                    </div>
                  </div>

                  <div className={styles.detailsWrapper}>
                    <Link
                      href={`/daily-ca/${article.slug}`}
                      className={styles.detailsButton}
                    >
                      See Details
                      <ArrowRight />
                    </Link>
                  </div>
                </article>
              );
            })
          ) : (
            <div className={styles.emptyState}>
              <Newspaper />
              <h3>No current affairs found</h3>
              <p>There are no articles in this category yet.</p>
            </div>
          )}
        </div>

        {hasMore && (
          <div className={styles.loadMoreWrapper}>
            <button
              type="button"
              className={styles.loadMoreButton}
              onClick={handleLoadMore}
            >
              Load More
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}