
import Link from "next/link";
import {
  Landmark,
  Globe2,
  ChartNoAxesCombined,
  FlaskConical,
  Leaf,
  Trophy,
  Medal,
  Layers3,
  ArrowRight,
} from "lucide-react";
import styles from "./PracticeByTopic.module.scss";

const TOPICS = [
  {
    name: "National Affairs",
    questions: "1,240",
    slug: "national-affairs",
    icon: Landmark,
    color: "purple",
  },
  {
    name: "International Affairs",
    questions: "980",
    slug: "international-affairs",
    icon: Globe2,
    color: "blue",
  },
  {
    name: "Economy",
    questions: "860",
    slug: "economy",
    icon: ChartNoAxesCombined,
    color: "pink",
  },
  {
    name: "Science & Technology",
    questions: "1,120",
    slug: "science-technology",
    icon: FlaskConical,
    color: "violet",
  },
  {
    name: "Environment",
    questions: "620",
    slug: "environment",
    icon: Leaf,
    color: "green",
  },
  {
    name: "Sports",
    questions: "540",
    slug: "sports",
    icon: Trophy,
    color: "orange",
  },
  {
    name: "Awards & Honours",
    questions: "410",
    slug: "awards-honours",
    icon: Medal,
    color: "gold",
  },
  {
    name: "Govt. Schemes",
    questions: "720",
    slug: "government-schemes",
    icon: Layers3,
    color: "purple",
  },
];

export default function PracticeByTopic() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.title}>
            <Layers3 />
            <h2>Practice by Topic</h2>
          </div>

          <Link href="/topics" className={styles.viewAll}>
            View All Topics
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className={styles.topicGrid}>
          {TOPICS.map((topic) => {
            const Icon = topic.icon;

            return (
              <Link
                href={`/practice/topic/${topic.slug}`}
                key={topic.slug}
                className={styles.topicCard}
              >
                <div
                  className={`${styles.topicIcon} ${styles[topic.color]}`}
                >
                  <Icon />
                </div>

                <div className={styles.topicInfo}>
                  <h3>{topic.name}</h3>
                  <span>{topic.questions} Questions</span>
                </div>

                <ArrowRight className={styles.cardArrow} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
