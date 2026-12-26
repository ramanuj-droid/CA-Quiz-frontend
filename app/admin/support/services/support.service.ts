
import api from "../../../services/api";

import type {
  SupportTicket,
  SupportKpi,
  SupportStatus,
  SupportPagination,
  GetSupportParams,
} from "../constants/support";

interface SupportListApiResponse {
  success: boolean;
  message: string;
  data: SupportTicket[];
  pagination: SupportPagination;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface GetAllSupportResponse {
  tickets: SupportTicket[];
  pagination: SupportPagination;
}

// GET /admin/support
export const getAllSupport = async (
  params: GetSupportParams = {}
): Promise<GetAllSupportResponse> => {
  const response = await api.get<SupportListApiResponse>(
    "/support",
    { params }
  );

  return {
    tickets: response.data.data ?? [],
    pagination: response.data.pagination,
  };
};

// GET /admin/support/kpi
export const getSupportKpi = async (): Promise<SupportKpi> => {
  const response = await api.get<ApiResponse<SupportKpi>>(
    "/support/kpi"
  );

  return response.data.data;
};

// PATCH /admin/support/:id
export const updateSupportStatus = async (
  ticketId: string,
  status: SupportStatus
): Promise<SupportTicket> => {
  const response = await api.patch<ApiResponse<SupportTicket>>(
    `/support/${ticketId}`,
    { status }
  );

  return response.data.data;
};

// DELETE /admin/support/:id
export const deleteSupport = async (
  ticketId: string
): Promise<string> => {
  const response = await api.delete<ApiResponse<{ id: string }>>(
    `/support/${ticketId}`
  );

  return response.data.message;
};
