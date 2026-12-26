
import api from "../../../services/api";

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
  examPreference:
    | "UPSC"
    | "SSC"
    | "BANKING"
    | "RAILWAY"
    | "STATE_PSC"
    | "DEFENCE"
    | "TEACHING"
    | "OTHER";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfilePayload {
  username?: string;
  examPreference?: UserProfile["examPreference"];
}

interface ProfileResponse {
  success: boolean;
  message: string;
  data: UserProfile;
}

// Get logged-in user's profile
export const getMyProfile = async (): Promise<UserProfile> => {
  const response = await api.get<ProfileResponse>("/profile/me");

  return response.data.data;
};

// Update logged-in user's profile
export const updateMyProfile = async (
  payload: UpdateProfilePayload
): Promise<UserProfile> => {
  const response = await api.patch<ProfileResponse>(
    "/profile/me",
    payload
  );

  return response.data.data;
};
