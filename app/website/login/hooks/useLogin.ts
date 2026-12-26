
"use client";

import { useState } from "react";

import {
  loginUser,
  type LoginPayload,
} from "../services/auth.service";

import { useAuth } from "@/app/context/AuthContext";

export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login: updateAuthUser } = useAuth();

  const login = async (payload: LoginPayload) => {
    try {
      setLoading(true);
      setError("");

      const loggedInUser = await loginUser(payload);

      // Update global authentication state
      updateAuthUser(loggedInUser);

      return loggedInUser;
    } catch (err: unknown) {
      const message =
        (err as {
          response?: {
            data?: {
              message?: string;
            };
          };
        }).response?.data?.message ||
        "Login failed. Please try again.";

      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    loading,
    error,
    setError,
  };
}
