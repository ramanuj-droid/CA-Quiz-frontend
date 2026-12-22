
import {
  BookOpen,
  UserCheck,
  ShieldCheck,
  ClipboardCheck,
  Copyright,
  AlertCircle,
  RefreshCw,
  Mail,
} from "lucide-react";

export const TERMS_LAST_UPDATED = "22 December 2026";

export const TERMS_INTRO = {
  title: "Terms & Conditions",
  description:
    "Please read these terms carefully before using CurrentAffairQuiz.com. By accessing or using our platform, you agree to follow these terms and conditions.",
};

export const TERMS_SECTIONS = [
  {
    id: "acceptance",
    icon: UserCheck,
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing, browsing or using CurrentAffairQuiz.com, you acknowledge that you have read and understood these Terms & Conditions and agree to be bound by them.",
      "If you do not agree with any part of these terms, please discontinue using the platform.",
    ],
  },
  {
    id: "platform",
    icon: BookOpen,
    title: "2. About Our Platform",
    paragraphs: [
      "CurrentAffairQuiz.com is an educational platform designed to help students and competitive examination aspirants learn and practice current affairs.",
      "Our platform may provide daily current affairs updates, practice quizzes, topic-wise learning resources, exam-wise preparation tools and competitive leaderboards.",
      "We may add, modify or discontinue features as the platform develops.",
    ],
  },
  {
    id: "accounts",
    icon: UserCheck,
    title: "3. User Accounts",
    paragraphs: [
      "Certain features may require you to create an account. You agree to provide accurate and updated information during registration.",
      "You are responsible for maintaining the confidentiality of your login credentials and for activities performed through your account.",
      "You must notify us if you suspect unauthorized access to your account.",
      "You must not create accounts using false identities, impersonate another person or misuse another user's account.",
    ],
  },
  {
    id: "usage",
    icon: ShieldCheck,
    title: "4. Acceptable Use",
    paragraphs: [
      "You agree to use CurrentAffairQuiz.com only for lawful educational and personal purposes.",
      "You must not:",
    ],
    bullets: [
      "Attempt to manipulate quiz scores, points or leaderboard rankings.",
      "Use automated scripts, bots or other tools to gain unfair advantages.",
      "Copy, distribute or commercially exploit platform content without permission.",
      "Attempt to disrupt, damage or gain unauthorized access to our systems.",
      "Upload or transmit harmful, misleading or unlawful content.",
      "Harass, abuse or impersonate other users.",
    ],
  },
  {
    id: "quizzes",
    icon: ClipboardCheck,
    title: "5. Quizzes, Points and Leaderboards",
    paragraphs: [
      "Quiz scores, points, streaks and leaderboard rankings are intended to encourage learning and healthy competition.",
      "We reserve the right to review suspicious activity, correct scoring errors, remove invalid attempts and adjust rankings where necessary.",
      "Leaderboard positions and points may change based on platform rules, scoring updates and verified quiz activity.",
      "Users must not attempt to manipulate rankings or exploit technical issues in the quiz system.",
    ],
  },
  {
    id: "content",
    icon: Copyright,
    title: "6. Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, the platform's original design, branding, interface, written materials, graphics and software are owned by or licensed to CurrentAffairQuiz.com.",
      "You may access and use platform content for personal educational purposes.",
      "You may not reproduce, republish, distribute, sell or commercially exploit protected platform content without prior written permission.",
      "Third-party names, logos and materials remain the property of their respective owners.",
    ],
  },
  {
    id: "disclaimer",
    icon: AlertCircle,
    title: "7. Educational Disclaimer",
    paragraphs: [
      "CurrentAffairQuiz.com is an independent educational and practice platform. It is not an official examination authority or government recruitment body.",
      "Our content is provided for general educational and informational purposes. We aim to maintain accuracy but do not guarantee that every update, question or explanation is complete, error-free or suitable for every examination.",
      "Users should verify important information through official sources and examination notifications.",
      "Using our platform does not guarantee examination success, selection or any particular result.",
    ],
  },
  {
    id: "availability",
    icon: RefreshCw,
    title: "8. Platform Availability and Changes",
    paragraphs: [
      "We aim to keep the platform accessible and functional. However, uninterrupted availability cannot be guaranteed.",
      "Maintenance, technical problems, security issues or circumstances beyond our control may temporarily affect access.",
      "We may update, modify, suspend or discontinue platform features when reasonably necessary.",
    ],
  },
  {
    id: "liability",
    icon: AlertCircle,
    title: "9. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, CurrentAffairQuiz.com and its operators will not be liable for indirect, incidental or consequential losses arising from the use of, or inability to use, the platform.",
      "We are not responsible for decisions made solely on the basis of information available on the platform.",
      "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    id: "termination",
    icon: UserCheck,
    title: "10. Account Suspension or Termination",
    paragraphs: [
      "We may restrict, suspend or terminate access to an account if we reasonably believe that a user has violated these terms, engaged in fraudulent activity or compromised platform security.",
      "Where appropriate, we may take action against invalid quiz attempts, manipulated scores or abusive activity.",
    ],
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "11. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions from time to time to reflect changes in our platform, services or applicable requirements.",
      "Updated terms will be published on this page with a revised last-updated date.",
      "Your continued use of the platform after updated terms are published constitutes acceptance of the revised terms, to the extent permitted by law.",
    ],
  },
];

export const TERMS_CONTACT = {
  icon: Mail,
  title: "Questions About These Terms?",
  description:
    "If you have any questions or concerns regarding these Terms & Conditions, please contact our support team.",
  buttonLabel: "Contact Support",
  href: "/support",
};
