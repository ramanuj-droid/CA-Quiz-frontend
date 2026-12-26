
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAllUsers,
  getUsersKpi,
  deleteUser,
  type AdminUser,
  type UsersKpi,
  type UsersPagination,
} from "../services/user.service";

const ITEMS_PER_PAGE = 10;

const INITIAL_KPI: UsersKpi = {
  totalUsers: 0,
  activeUsers: 0,
  inactiveUsers: 0,
};

const INITIAL_PAGINATION: UsersPagination = {
  totalUsers: 0,
  currentPage: 1,
  totalPages: 0,
  limit: ITEMS_PER_PAGE,
};

export default function useAdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [kpi, setKpi] = useState<UsersKpi>(INITIAL_KPI);

  const [pagination, setPagination] =
    useState<UsersPagination>(INITIAL_PAGINATION);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [kpiLoading, setKpiLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllUsers({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        search: search.trim(),
      });

      setUsers(response?.users ?? []);

      setPagination({
        totalUsers: response?.pagination?.totalUsers ?? 0,
        currentPage:
          response?.pagination?.currentPage ?? currentPage,
        totalPages: response?.pagination?.totalPages ?? 0,
        limit: response?.pagination?.limit ?? ITEMS_PER_PAGE,
      });
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message || "Failed to fetch users.";

      setError(message);
      setUsers([]);
      setPagination(INITIAL_PAGINATION);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  // Fetch KPI
  const fetchKpi = useCallback(async () => {
    try {
      setKpiLoading(true);

      const response = await getUsersKpi();

      setKpi({
        totalUsers: response?.totalUsers ?? 0,
        activeUsers: response?.activeUsers ?? 0,
        inactiveUsers: response?.inactiveUsers ?? 0,
      });
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message ||
        "Failed to fetch user statistics.";

      setError(message);
    } finally {
      setKpiLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    fetchKpi();
  }, [fetchKpi]);

  // Search
  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Pagination
  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.totalPages) return;

    setCurrentPage(page);
  };

  // Delete user
  const handleDeleteUser = async (userId: string) => {
    try {
      setDeletingId(userId);
      setError("");

      await deleteUser(userId);

      // Refresh both user list and KPI
      await Promise.all([fetchUsers(), fetchKpi()]);
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message || "Failed to delete user.";

      setError(message);
    } finally {
      setDeletingId(null);
    }
  };

  return {
    users,
    kpi,
    pagination,
    search,
    currentPage,
    loading,
    kpiLoading,
    deletingId,
    error,

    handleSearch,
    handlePageChange,
    handleDeleteUser,

    refreshUsers: fetchUsers,
    refreshKpi: fetchKpi,
  };
}
