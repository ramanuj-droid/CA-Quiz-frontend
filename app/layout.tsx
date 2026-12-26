
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { AuthProvider } from "./context/AuthContext";
import { QuizProvider } from "./context/QuizContext";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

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
      <body className={`${inter.variable} antialiased`}>
        <AuthProvider>
          <QuizProvider>
            {children}
          </QuizProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
