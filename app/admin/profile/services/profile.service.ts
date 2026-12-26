
import api from "../../../services/api";

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
  examPreference: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProfileApiResponse {
  success: boolean;
  message: string;
  data: UserProfile;
}

export const getMyProfile = async (): Promise<UserProfile> => {
  const response = await api.get<ProfileApiResponse>("/profile/me");

  return response.data.data;
};
