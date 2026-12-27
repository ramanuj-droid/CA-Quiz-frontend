"use client";

import { useCallback, useEffect, useState } from "react";
import {  getMyProfile,  type UserProfile,} from "../services/profile.service";
interface UseProfileOptions {  enabled?: boolean;}

export interface UseProfileReturn {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useProfile = ({  enabled = true,
}: UseProfileOptions = {}): UseProfileReturn => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async (): Promise<void> => {
    if (!enabled) { setLoading(false); return; }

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

  useEffect(() => { void fetchProfile(); }, [fetchProfile]);

  return { profile, loading, error, refetch: fetchProfile,
  };
};