
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getMyProfile,
  type UserProfile,
} from "../services/profile.service";

interface UseProfileOptions {
  enabled?: boolean;
}

export const useProfile = ({
  enabled = true,
}: UseProfileOptions = {}) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await getMyProfile();

      setProfile(data);
    } catch (err) {
      console.error("Profile fetch error:", err);

      setProfile(null);
      setError("Failed to load profile information.");
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    error,
    refetch: fetchProfile,
  };
};
