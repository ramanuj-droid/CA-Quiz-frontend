
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../context/AuthContext";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/website/login");
    }
  }, [isLoading, isAuthenticated, router]);

  // Prevent profile content from rendering before authentication is checked
  if (isLoading || !isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <div className="profile-auth-loader" />
        <p>Checking authentication...</p>

        <style jsx>{`
          .profile-auth-loader {
            width: 32px;
            height: 32px;
            border: 3px solid #e5e7eb;
            border-top-color: #5145cd;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );
  }

  return <>{children}</>;
}
