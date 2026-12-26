"use client";

import { Search, Trash2, Pencil, ChevronLeft, ChevronRight,} from "lucide-react";

import { SUPPORT_SUBJECT_LABELS, SUPPORT_STATUS_LABELS,} from "../constants/support";

import type { SupportStatus } from "../constants/support";

import useAdminSupport from "../hooks/useAdminSupport";
import styles from "./SupportTable.module.scss";

export default function SupportTable() {
  const { tickets, search, currentPage, pagination,
    loading,  updatingId,  deletingId,  error,
    handleSearch, handlePageChange, handleUpdateStatus,
    handleDeleteTicket,
  } = useAdminSupport();

  const handlePatch = async (
    ticketId: string,
    currentStatus: SupportStatus
  ) => {
    const nextStatus: SupportStatus =
      currentStatus === "OPEN"
        ? "IN_PROGRESS"
        : currentStatus === "IN_PROGRESS"
          ? "RESOLVED"
          : "OPEN";

    await handleUpdateStatus(ticketId, nextStatus);
  };

  const handleDelete = async (ticketId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this support ticket?"
    );

    if (!confirmed) return;

    await handleDeleteTicket(ticketId);
  };

  const getStatusClass = (status: SupportStatus) => {
    switch (status) {
      case "OPEN":
        return styles.open;

      case "IN_PROGRESS":
        return styles.inProgress;

      case "RESOLVED":
        return styles.resolved;

      default:
        return "";
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const startItem =
    pagination.totalTickets === 0
      ? 0
      : (currentPage - 1) * pagination.limit + 1;

  const endItem = Math.min(
    currentPage * pagination.limit,
    pagination.totalTickets
  );

  return (
    <section className={styles.tableSection}>
      <div className={styles.tableHeader}>
        <div>
          <h2>Support Requests</h2>
          <p>Manage and respond to user support requests.</p>
        </div>

        <div className={styles.searchBox}>
          <Search size={19} />

          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(event) =>
              handleSearch(event.target.value)
            }
          />
        </div>
      </div>

      {error && (
        <p className={styles.errorMessage} role="alert">
          {error}
        </p>
      )}

      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>User</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  Loading support requests...
                </td>
              </tr>
            ) : tickets.length > 0 ? (
              tickets.map((ticket) => {
                const isUpdating = updatingId === ticket._id;
                const isDeleting = deletingId === ticket._id;
                const isBusy = isUpdating || isDeleting;

                return (
                  <tr key={ticket._id}>
                    <td className={styles.ticketId}>
                      {ticket._id.slice(-8).toUpperCase()}
                    </td>

                    <td>
                      <div className={styles.userInfo}>
                        <strong>{ticket.name}</strong>
                        <span>{ticket.email}</span>
                      </div>
                    </td>

                    <td>
                      <span className={styles.subject}>
                        {SUPPORT_SUBJECT_LABELS[ticket.subject]}
                      </span>
                    </td>

                    <td>
                      <p
                        className={styles.message}
                        title={ticket.message}
                      >
                        {ticket.message}
                      </p>
                    </td>

                    <td className={styles.date}>
                      {formatDate(ticket.createdAt)}
                    </td>

                    <td>
                      <span
                        className={`${styles.status} ${getStatusClass(
                          ticket.status
                        )}`}
                      >
                        {SUPPORT_STATUS_LABELS[ticket.status]}
                      </span>
                    </td>

                    <td>
                      <div className={styles.actions}>
                        <button
                          type="button"
                          className={styles.patchButton}
                          onClick={() =>
                            handlePatch(ticket._id, ticket.status)
                          }
                          disabled={isBusy}
                          title="Update ticket status"
                          aria-label={`Update ${ticket._id}`}
                        >
                          <Pencil size={16} />
                          {isUpdating ? "UPDATING..." : "PATCH"}
                        </button>

                        <button
                          type="button"
                          className={styles.deleteButton}
                          onClick={() => handleDelete(ticket._id)}
                          disabled={isBusy}
                          title="Delete ticket"
                          aria-label={`Delete ${ticket._id}`}
                        >
                          <Trash2 size={16} />
                          {isDeleting ? "DELETING..." : "DELETE"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  No support requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span>
          Showing {startItem} - {endItem} of{" "}
          {pagination.totalTickets} tickets
        </span>

        <div className={styles.paginationActions}>
          <button
            type="button"
            disabled={currentPage <= 1 || loading}
            onClick={() => handlePageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <span>
            {currentPage} / {Math.max(1, pagination.totalPages)}
          </span>

          <button
            type="button"
            disabled={
              currentPage >= pagination.totalPages || loading
            }
            onClick={() => handlePageChange(currentPage + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
