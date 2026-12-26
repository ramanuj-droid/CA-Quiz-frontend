
import api from "../../../services/api";

export interface AdminUser {
  _id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
  isActive: boolean;
  examPreference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UsersKpi {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}

export interface UsersPagination {
  totalUsers: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

export interface GetAllUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface GetAllUsersResponse {
  success: boolean;
  message: string;
  data: AdminUser[];
  pagination: UsersPagination;
}

// GET /admin/users
export const getAllUsers = async (
  params: GetAllUsersParams = {}
): Promise<{
  users: AdminUser[];
  pagination: UsersPagination;
}> => {
  const response = await api.get<GetAllUsersResponse>(
    "/admin/users",
    { params }
  );

  return {
    users: response.data.data ?? [],
    pagination: response.data.pagination,
  };
};

// GET /admin/users/kpi
export const getUsersKpi = async (): Promise<UsersKpi> => {
  const response = await api.get<ApiResponse<UsersKpi>>(
    "/admin/users/kpi"
  );

  return response.data.data;
};

// DELETE /admin/users/:id
export const deleteUser = async (
  userId: string
): Promise<string> => {
  const response = await api.delete<ApiResponse<null>>(
    `/admin/users/${userId}`
  );

  return response.data.message;
};
