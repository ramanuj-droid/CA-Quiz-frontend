
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAllSupport,
  getSupportKpi,
  updateSupportStatus,
  deleteSupport,
} from "../services/support.service";

import type {
  SupportTicket,
  SupportKpi,
  SupportStatus,
  SupportPagination,
} from "../constants/support";

const ITEMS_PER_PAGE = 10;

const INITIAL_KPI: SupportKpi = {
  totalTickets: 0,
  openTickets: 0,
  resolvedTickets: 0,
};

const INITIAL_PAGINATION: SupportPagination = {
  totalTickets: 0,
  currentPage: 1,
  totalPages: 0,
  limit: ITEMS_PER_PAGE,
};

export default function useAdminSupport() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [kpi, setKpi] = useState<SupportKpi>(INITIAL_KPI);

  const [pagination, setPagination] =
    useState<SupportPagination>(INITIAL_PAGINATION);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [kpiLoading, setKpiLoading] = useState(true);

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [error, setError] = useState("");

  // Fetch support tickets
  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllSupport({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        search: search.trim(),
      });

      setTickets(response?.tickets ?? []);

      setPagination({
        totalTickets: response?.pagination?.totalTickets ?? 0,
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
        ).response?.data?.message ||
        "Failed to fetch support tickets.";

      setError(message);
      setTickets([]);
      setPagination(INITIAL_PAGINATION);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  // Fetch support KPI
  const fetchKpi = useCallback(async () => {
    try {
      setKpiLoading(true);

      const response = await getSupportKpi();

      setKpi({
        totalTickets: response?.totalTickets ?? 0,
        openTickets: response?.openTickets ?? 0,
        resolvedTickets: response?.resolvedTickets ?? 0,
      });
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message ||
        "Failed to fetch support statistics.";

      setError(message);
    } finally {
      setKpiLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  useEffect(() => {
    fetchKpi();
  }, [fetchKpi]);

  // Search tickets
  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Pagination
  const handlePageChange = (page: number) => {
    if (page < 1 || page > pagination.totalPages) return;

    setCurrentPage(page);
  };

  // Update ticket status
  const handleUpdateStatus = async (
    ticketId: string,
    status: SupportStatus
  ) => {
    try {
      setUpdatingId(ticketId);
      setError("");

      const updatedTicket = await updateSupportStatus(
        ticketId,
        status
      );

      setTickets((previous) =>
        previous.map((ticket) =>
          ticket._id === ticketId
            ? { ...ticket, ...updatedTicket }
            : ticket
        )
      );

      await fetchKpi();

      return updatedTicket;
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message ||
        "Failed to update support ticket status.";

      setError(message);
      return null;
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete ticket
  const handleDeleteTicket = async (ticketId: string) => {
    try {
      setDeletingId(ticketId);
      setError("");

      await deleteSupport(ticketId);

      // Refresh ticket list and KPI
      await Promise.all([
        fetchTickets(),
        fetchKpi(),
      ]);

      return true;
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
          }
        ).response?.data?.message ||
        "Failed to delete support ticket.";

      setError(message);
      return false;
    } finally {
      setDeletingId(null);
    }
  };

  return {
    tickets,
    kpi,
    pagination,

    search,
    currentPage,

    loading,
    kpiLoading,

    updatingId,
    deletingId,

    error,

    handleSearch,
    handlePageChange,
    handleUpdateStatus,
    handleDeleteTicket,

    refreshTickets: fetchTickets,
    refreshKpi: fetchKpi,
  };
}
