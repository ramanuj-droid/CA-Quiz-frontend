
export type SupportStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: SupportStatus;
  createdAt: string;
}

export const SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "SUP-001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    subject: "Login Issue",
    message: "I am unable to log in to my account even after resetting my password.",
    status: "OPEN",
    createdAt: "22 Dec 2026",
  },
  {
    id: "SUP-002",
    name: "Priya Singh",
    email: "priya@gmail.com",
    subject: "Quiz Submission",
    message: "My quiz submission is not getting recorded after completing all questions.",
    status: "IN_PROGRESS",
    createdAt: "21 Dec 2026",
  },
  {
    id: "SUP-003",
    name: "Amit Kumar",
    email: "amit@gmail.com",
    subject: "Account Related",
    message: "I want to update the email address associated with my account.",
    status: "RESOLVED",
    createdAt: "20 Dec 2026",
  },
  {
    id: "SUP-004",
    name: "Sneha Das",
    email: "sneha@gmail.com",
    subject: "Technical Issue",
    message: "The practice page is not loading properly on my mobile device.",
    status: "OPEN",
    createdAt: "19 Dec 2026",
  },
  {
    id: "SUP-005",
    name: "Arjun Verma",
    email: "arjun@gmail.com",
    subject: "Other",
    message: "I need some information regarding the platform and its features.",
    status: "RESOLVED",
    createdAt: "18 Dec 2026",
  },
];

export const SUPPORT_KPI = [
  {
    id: "total",
    label: "Total Tickets",
    value: SUPPORT_TICKETS.length,
    description: "All received support requests",
    icon: "Inbox",
  },
  {
    id: "open",
    label: "Open Tickets",
    value: SUPPORT_TICKETS.filter(
      (ticket) => ticket.status === "OPEN"
    ).length,
    description: "Awaiting support response",
    icon: "Clock",
  },
  {
    id: "resolved",
    label: "Resolved Tickets",
    value: SUPPORT_TICKETS.filter(
      (ticket) => ticket.status === "RESOLVED"
    ).length,
    description: "Successfully resolved requests",
    icon: "CheckCircle",
  },
];
