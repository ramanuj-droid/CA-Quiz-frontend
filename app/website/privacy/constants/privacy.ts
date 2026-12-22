
import {
  ShieldCheck,
  User,
  Database,
  Cookie,
  Lock,
  Share2,
  Clock,
  Scale,
  RefreshCw,
  Mail,
} from "lucide-react";

export const PRIVACY_LAST_UPDATED = "22 December 2026";

export const PRIVACY_INTRO = {
  title: "Privacy Policy",
  description:
    "Your privacy matters to us. This policy explains how CurrentAffairQuiz.com collects, uses, stores and protects your information when you use our platform.",
};

export const PRIVACY_SECTIONS = [
  {
    id: "introduction",
    icon: ShieldCheck,
    title: "1. Introduction",
    paragraphs: [
      "CurrentAffairQuiz.com respects your privacy and is committed to handling your personal information responsibly.",
      "This Privacy Policy describes the information we may collect, how we use it, when it may be shared and the choices available to you.",
      "By using our platform, you acknowledge the practices described in this policy.",
    ],
  },
  {
    id: "information",
    icon: User,
    title: "2. Information We Collect",
    paragraphs: [
      "Depending on how you use the platform, we may collect the following categories of information:",
    ],
    bullets: [
      "Account information: Name, email address, username and authentication details.",
      "Profile information: Exam preferences and other details you choose to provide.",
      "Learning activity: Quiz attempts, answers, scores, points, streaks and leaderboard activity.",
      "Support information: Messages and details you submit when contacting our support team.",
      "Technical information: Browser type, device information, IP address and basic diagnostic data.",
    ],
  },
  {
    id: "usage",
    icon: Database,
    title: "3. How We Use Your Information",
    paragraphs: [
      "We use collected information for legitimate platform and service purposes, including:",
    ],
    bullets: [
      "Creating and managing user accounts.",
      "Providing quizzes, learning resources and personalized exam-related features.",
      "Calculating quiz scores, points, streaks and leaderboard rankings.",
      "Responding to support requests and user feedback.",
      "Maintaining platform security and preventing fraudulent activity.",
      "Understanding platform usage and improving performance and user experience.",
      "Communicating important service updates where necessary.",
    ],
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "4. Cookies and Similar Technologies",
    paragraphs: [
      "Our platform may use cookies and similar technologies to maintain login sessions, remember preferences, improve functionality and understand how users interact with the website.",
      "You can manage or disable cookies through your browser settings. Some platform features may not function correctly if essential cookies are disabled.",
    ],
  },
  {
    id: "security",
    icon: Lock,
    title: "5. Data Security",
    paragraphs: [
      "We use reasonable technical and organizational measures intended to protect personal information against unauthorized access, alteration, disclosure or destruction.",
      "These measures may include access controls, secure authentication and appropriate data protection practices.",
      "However, no internet transmission or electronic storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    id: "sharing",
    icon: Share2,
    title: "6. Sharing of Information",
    paragraphs: [
      "We do not sell your personal information.",
      "We may share relevant information with trusted service providers who help us operate the platform, such as hosting, database, analytics, authentication and communication providers.",
      "Information may also be disclosed where required by applicable law, legal process or to protect the rights, safety and security of our users and platform.",
      "Public leaderboard information may display your chosen username, rank and points. Avoid using personally identifying information as your public username.",
    ],
  },
  {
    id: "retention",
    icon: Clock,
    title: "7. Data Retention",
    paragraphs: [
      "We retain personal information for as long as reasonably necessary to provide our services, maintain account records, resolve disputes, enforce our terms and meet applicable legal requirements.",
      "Retention periods may vary depending on the type of information and the purpose for which it was collected.",
      "When information is no longer required, we take reasonable steps to delete or anonymize it, subject to applicable legal obligations.",
    ],
  },
  {
    id: "rights",
    icon: Scale,
    title: "8. Your Privacy Choices and Rights",
    paragraphs: [
      "Subject to applicable law, you may have rights regarding your personal information, including:",
    ],
    bullets: [
      "Requesting access to personal information associated with your account.",
      "Requesting correction of inaccurate or incomplete information.",
      "Requesting deletion of personal information, subject to legal and operational requirements.",
      "Withdrawing consent where processing is based on consent.",
      "Raising concerns or submitting a privacy-related complaint.",
    ],
    footer:
      "To exercise an applicable privacy right, contact us using the support details provided below. We may need to verify your identity before processing a request.",
  },
  {
    id: "third-party",
    icon: Share2,
    title: "9. Third-Party Services and Links",
    paragraphs: [
      "Our platform may use third-party services or contain links to external websites.",
      "These services and websites operate under their own privacy policies and practices. We are not responsible for the privacy or security practices of third parties.",
      "We recommend reviewing the privacy policies of external services before providing them with personal information.",
    ],
  },
  {
    id: "children",
    icon: User,
    title: "10. Children's Privacy",
    paragraphs: [
      "Our platform is intended for people preparing for educational and competitive examinations.",
      "We do not knowingly collect personal information from children in circumstances where parental consent or other legal authorization is required but has not been obtained.",
      "If you believe a child has provided personal information inappropriately, please contact us so that we can review the matter.",
    ],
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "11. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, data practices or applicable legal requirements.",
      "Any updated version will be published on this page with a revised last-updated date.",
      "We encourage users to review this page periodically.",
    ],
  },
];

export const PRIVACY_CONTACT = {
  icon: Mail,
  title: "Questions About Your Privacy?",
  description:
    "For privacy questions, data access requests or concerns about how your information is handled, contact our support team.",
  buttonLabel: "Contact Support",
  href: "/support",
};
