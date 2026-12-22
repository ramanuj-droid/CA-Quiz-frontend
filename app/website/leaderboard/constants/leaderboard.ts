
export interface LeaderboardStudent {
  id: number;
  name: string;
  avatar: string;
  exam: string;
  points: number;
  quizzes: number;
  accuracy: number;
  streak: number;
}

export const LEADERBOARD_DATA: LeaderboardStudent[] = [
  {
    id: 1,
    name: "Rahul Verma",
    avatar: "https://i.pravatar.cc/100?img=12",
    exam: "UPSC",
    points: 1050,
    quizzes: 48,
    accuracy: 96,
    streak: 18,
  },
  {
    id: 2,
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/100?img=47",
    exam: "SSC",
    points: 980,
    quizzes: 42,
    accuracy: 94,
    streak: 15,
  },
  {
    id: 3,
    name: "Aman Raj",
    avatar: "https://i.pravatar.cc/100?img=13",
    exam: "Banking",
    points: 870,
    quizzes: 39,
    accuracy: 91,
    streak: 12,
  },
  {
    id: 4,
    name: "Neha Singh",
    avatar: "https://i.pravatar.cc/100?img=44",
    exam: "UPSC",
    points: 820,
    quizzes: 36,
    accuracy: 89,
    streak: 11,
  },
  {
    id: 5,
    name: "Arjun Kumar",
    avatar: "https://i.pravatar.cc/100?img=51",
    exam: "Railway",
    points: 790,
    quizzes: 34,
    accuracy: 88,
    streak: 10,
  },
  {
    id: 6,
    name: "Sneha Das",
    avatar: "https://i.pravatar.cc/100?img=49",
    exam: "SSC",
    points: 750,
    quizzes: 31,
    accuracy: 86,
    streak: 9,
  },
  {
    id: 7,
    name: "Rohan Gupta",
    avatar: "https://i.pravatar.cc/100?img=59",
    exam: "Banking",
    points: 710,
    quizzes: 29,
    accuracy: 85,
    streak: 8,
  },
  {
    id: 8,
    name: "Ananya Roy",
    avatar: "https://i.pravatar.cc/100?img=45",
    exam: "State PSC",
    points: 680,
    quizzes: 27,
    accuracy: 83,
    streak: 7,
  },
  {
    id: 9,
    name: "Vikash Yadav",
    avatar: "https://i.pravatar.cc/100?img=60",
    exam: "Defence",
    points: 640,
    quizzes: 25,
    accuracy: 81,
    streak: 6,
  },
  {
    id: 10,
    name: "Pooja Mehta",
    avatar: "https://i.pravatar.cc/100?img=48",
    exam: "Teaching",
    points: 610,
    quizzes: 23,
    accuracy: 80,
    streak: 5,
  },
];

export const CURRENT_USER_ID = 4;
export const LEADERBOARD_PAGE_SIZE = 5;
