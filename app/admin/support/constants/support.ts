
export type SupportStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export type SupportSubject =
  | "LOGIN_ISSUE"
  | "ACCOUNT_RELATED"
  | "QUIZ_SUBMISSION"
  | "TECHNICAL_ISSUE"
  | "OTHER";

export interface SupportTicket {
  _id: string;
  user?: {
    _id?: string;
    username: string;
    email: string;
  } | null;
  name: string;
  email: string;
  subject: SupportSubject;
  message: string;
  status: SupportStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SupportKpi {
  totalTickets: number;
  openTickets: number;
  resolvedTickets: number;
}

export interface SupportPagination {
  totalTickets: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

export interface GetSupportParams {
  page?: number;
  limit?: number;
  search?: string;
}

// Display labels for support subjects
export const SUPPORT_SUBJECT_LABELS: Record<
  SupportSubject,
  string
> = {
  LOGIN_ISSUE: "Login Issue",
  ACCOUNT_RELATED: "Account Related",
  QUIZ_SUBMISSION: "Quiz Submission",
  TECHNICAL_ISSUE: "Technical Issue",
  OTHER: "Other",
};

// Display labels for ticket statuses
export const SUPPORT_STATUS_LABELS: Record<
  SupportStatus,
  string
> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
};
