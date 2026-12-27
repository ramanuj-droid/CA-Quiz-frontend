"use client";

import { useCallback, useEffect, useState } from "react";

import { getMyProfile, updateMyProfile, type UserProfile, type UpdateProfilePayload,} from "../service/profile.service";

interface UseProfileReturn {
  profile: UserProfile | null;
  loading: boolean;
  updating: boolean;
  error: string | null;
  fetchProfile: () => Promise<void>;
  refetch: () => Promise<void>;
  updateProfile: (
    payload: UpdateProfilePayload
  ) => Promise<UserProfile | null>;
}

export const useProfile = (): UseProfileReturn => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const data = await getMyProfile();

      setProfile(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(
    async (
      payload: UpdateProfilePayload
    ): Promise<UserProfile | null> => {
      try {
        setUpdating(true);
        setError(null);

        const updatedProfile = await updateMyProfile(payload);

        setProfile(updatedProfile);
        return updatedProfile;
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to update profile."
        );

        return null;
      } finally {
        setUpdating(false);
      }
    },
    []
  );

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    updating,
    error,
    fetchProfile,
    refetch: fetchProfile,
    updateProfile,
  };
};
