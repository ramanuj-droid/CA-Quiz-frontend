
"use client";

import { useState } from "react";
import {
  registerUser,
  type RegisterPayload,
  type AuthUser,
} from "../services/auth.service";

export default function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);

  const register = async (payload: RegisterPayload) => {
    try {
      setLoading(true);
      setError("");

      const registeredUser = await registerUser(payload);

      setUser(registeredUser);

      return registeredUser;
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        "Registration failed. Please try again.";

      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    loading,
    error,
    user,
    setError,
  };
}
