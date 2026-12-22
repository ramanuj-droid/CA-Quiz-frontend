
"use client";

import { useState } from "react";
import {
  Search,
  Trash2,
  Pencil,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  SUPPORT_TICKETS,
  SupportTicket,
  SupportStatus,
} from "../constants/support";

import styles from "./SupportTable.module.scss";

interface SupportTableProps {
  onPatch?: (id: string, status: SupportStatus) => void;
  onDelete?: (id: string) => void;
}

const ITEMS_PER_PAGE = 5;

export default function SupportTable({
  onPatch,
  onDelete,
}: SupportTableProps) {
  const [tickets, setTickets] = useState<SupportTicket[]>(
    SUPPORT_TICKETS
  );

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTickets = tickets.filter((ticket) => {
    const query = search.toLowerCase();

    return (
      ticket.name.toLowerCase().includes(query) ||
      ticket.email.toLowerCase().includes(query) ||
      ticket.subject.toLowerCase().includes(query) ||
      ticket.id.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTickets.length / ITEMS_PER_PAGE)
  );

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePatch = (ticket: SupportTicket) => {
    const nextStatus: SupportStatus =
      ticket.status === "OPEN"
        ? "IN_PROGRESS"
        : ticket.status === "IN_PROGRESS"
          ? "RESOLVED"
          : "OPEN";

    onPatch?.(ticket.id, nextStatus);

    setTickets((previous) =>
      previous.map((item) =>
        item.id === ticket.id
          ? { ...item, status: nextStatus }
          : item
      )
    );
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this support ticket?"
    );

    if (!confirmed) return;

    onDelete?.(id);

    setTickets((previous) =>
      previous.filter((ticket) => ticket.id !== id)
    );

    setCurrentPage(1);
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
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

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
            {paginatedTickets.length > 0 ? (
              paginatedTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className={styles.ticketId}>
                    {ticket.id}
                  </td>

                  <td>
                    <div className={styles.userInfo}>
                      <strong>{ticket.name}</strong>
                      <span>{ticket.email}</span>
                    </div>
                  </td>

                  <td>
                    <span className={styles.subject}>
                      {ticket.subject}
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
                    {ticket.createdAt}
                  </td>

                  <td>
                    <span
                      className={`${styles.status} ${getStatusClass(
                        ticket.status
                      )}`}
                    >
                      {ticket.status.replace("_", " ")}
                    </span>
                  </td>

                  <td>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.patchButton}
                        onClick={() => handlePatch(ticket)}
                        title="Update ticket status"
                        aria-label={`Update ${ticket.id}`}
                      >
                        <Pencil size={16} />
                        PATCH
                      </button>

                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => handleDelete(ticket.id)}
                        title="Delete ticket"
                        aria-label={`Delete ${ticket.id}`}
                      >
                        <Trash2 size={16} />
                        DELETE
                      </button>
                    </div>
                  </td>
                </tr>
              ))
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
          Showing{" "}
          {filteredTickets.length === 0
            ? 0
            : (currentPage - 1) * ITEMS_PER_PAGE + 1}
          {" - "}
          {Math.min(
            currentPage * ITEMS_PER_PAGE,
            filteredTickets.length
          )}{" "}
          of {filteredTickets.length} tickets
        </span>

        <div className={styles.paginationActions}>
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => page + 1)
            }
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
