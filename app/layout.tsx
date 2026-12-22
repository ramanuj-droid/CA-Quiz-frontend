
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CurrentAffairQuiz.com | Daily Current Affairs",
    template: "%s | CurrentAffairQuiz.com",
  },
  description:
    "Practice daily current affairs quizzes for UPSC, SSC, Banking, Railway and other competitive exams in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
