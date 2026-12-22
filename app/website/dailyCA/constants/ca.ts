
export type CACategory =
  | "national"
  | "international"
  | "economy"
  | "science"
  | "sports";

export interface CAArticle {
  id: string;
  slug: string;
  category: CACategory;
  categoryLabel: string;
  title: string;
  summary: string;
  image: string;
  publishedAt: string;
  exams: string[];
}

export const CA_NEWS: CAArticle[] = [
  {
    id: "ca-001",
    slug: "sample-national-news",
    category: "national",
    categoryLabel: "National Affairs",
    title: "Sample National Affairs Headline",
    summary:
      "A short introduction to this national current-affairs topic. Add a verified news summary here.",
    image: "/images/ca/national-affairs.jpg",
    publishedAt: "21 Dec 2026",
    exams: ["UPSC", "SSC", "State PSC"],
  },
  {
    id: "ca-002",
    slug: "sample-international-news",
    category: "international",
    categoryLabel: "International Affairs",
    title: "Sample International Affairs Headline",
    summary:
      "A brief overview of an important international development, with its background and significance.",
    image: "/images/ca/international-affairs.jpg",
    publishedAt: "21 Dec 2026",
    exams: ["UPSC", "SSC", "Banking"],
  },
  {
    id: "ca-003",
    slug: "sample-economy-news",
    category: "economy",
    categoryLabel: "Economy",
    title: "Sample Economy and Finance Headline",
    summary:
      "A concise explanation of an economic development and its possible relevance for competitive exams.",
    image: "/images/ca/economy.jpg",
    publishedAt: "21 Dec 2026",
    exams: ["UPSC", "Banking", "SSC"],
  },
  {
    id: "ca-004",
    slug: "sample-science-news",
    category: "science",
    categoryLabel: "Science & Technology",
    title: "Sample Science and Technology Headline",
    summary:
      "Learn about a scientific development, its key features and why it matters.",
    image: "/images/ca/science.jpg",
    publishedAt: "21 Dec 2026",
    exams: ["UPSC", "SSC", "State PSC"],
  },
  {
    id: "ca-005",
    slug: "sample-sports-news",
    category: "sports",
    categoryLabel: "Sports",
    title: "Sample Sports Headline",
    summary:
      "A quick overview of an important sporting event, achievement or announcement.",
    image: "/images/ca/sports.jpg",
    publishedAt: "21 Dec 2026",
    exams: ["SSC", "Railway", "Defence"],
  },
  {
    id: "ca-006",
    slug: "sample-national-news-2",
    category: "national",
    categoryLabel: "National Affairs",
    title: "Another Sample National Affairs Headline",
    summary:
      "Add another verified national news update with a short, exam-focused explanation.",
    image: "/images/ca/national-affairs-2.jpg",
    publishedAt: "20 Dec 2026",
    exams: ["UPSC", "SSC"],
  },
  {
    id: "ca-007",
    slug: "sample-economy-news-2",
    category: "economy",
    categoryLabel: "Economy",
    title: "Another Sample Economy Headline",
    summary:
      "Use this space for important economic indicators, policies or financial developments.",
    image: "/images/ca/economy-2.jpg",
    publishedAt: "20 Dec 2026",
    exams: ["UPSC", "Banking"],
  },
  {
    id: "ca-008",
    slug: "sample-science-news-2",
    category: "science",
    categoryLabel: "Science & Technology",
    title: "Another Sample Science Headline",
    summary:
      "Add a verified update about research, technology, space or innovation.",
    image: "/images/ca/science-2.jpg",
    publishedAt: "20 Dec 2026",
    exams: ["UPSC", "SSC", "State PSC"],
  },
];

export const CA_PAGE_SIZE = 3;
