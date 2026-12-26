
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import { useAuth } from "../context/AuthContext";

import "./admin.scss";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const { user, isAuthenticated, isLoading } = useAuth();

  const isLoginPage = pathname === "/website/login";

  useEffect(() => {
    if (isLoading || isLoginPage) return;

    if (!isAuthenticated) {
      router.replace("/website/login");
      return;
    }

    if (user?.role !== "ADMIN") {
      router.replace("/website");
    }
  }, [
    isLoading,
    isAuthenticated,
    user,
    isLoginPage,
    router,
  ]);

  // Login page should not display admin sidebar or header.
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Wait until authentication is verified.
  if (isLoading) {
    return (
      <div className="adminAuthLoading">
        Checking authentication...
      </div>
    );
  }

  // Prevent dashboard rendering before redirect.
  if (!isAuthenticated || user?.role !== "ADMIN") {
    return null;
  }

  return (
    <main className="adminLayout">
      <Sidebar />

      <div className="adminMain">
        <Header />

        <div className="adminContent">
          {children}
        </div>
      </div>
    </main>
  );
}
