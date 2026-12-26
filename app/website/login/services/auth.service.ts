
import api from "../../../services/api";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
  examPreference?: string;
  isActive: boolean;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  examPreference?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Register
export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthUser> => {
  const response = await api.post<ApiResponse<AuthUser>>(
    "/auth/register",
    payload
  );

  return response.data.data;
};

// Login
export const loginUser = async (
  payload: LoginPayload
): Promise<AuthUser> => {
  const response = await api.post<ApiResponse<AuthUser>>(
    "/auth/login",
    payload
  );

  return response.data.data;
};

// Logout
export const logoutUser = async (): Promise<string> => {
  const response = await api.post<ApiResponse<null>>(
    "/auth/logout"
  );

  return response.data.message;
};
