
export type CACategory =
  | "national"
  | "international"
  | "economy"
  | "science"
  | "sports"
  | "environment"
  | "technology"
  | "politics"
  | "business"
  | "health"
  | "education"
  | "entertainment"
  | "other";

// Number of articles requested per API response
export const CA_PAGE_SIZE = 5;

// NewsData.io category mapping
export const CA_CATEGORY_OPTIONS: {
  label: string;
  value: CACategory;
}[] = [
  { label: "National Affairs", value: "national" },
  { label: "International Affairs", value: "international" },
  { label: "Economy", value: "economy" },
  { label: "Science & Technology", value: "technology" },
  { label: "Sports", value: "sports" },
  { label: "Environment", value: "environment" },
  { label: "Politics", value: "politics" },
  { label: "Business", value: "business" },
  { label: "Health", value: "health" },
  { label: "Education", value: "education" },
  { label: "Entertainment", value: "entertainment" },
  { label: "Other", value: "other" },
];
