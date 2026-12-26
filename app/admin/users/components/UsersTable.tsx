
"use client";

import {
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import useAdminUsers from "../hooks/useAdminUsers";
import styles from "./UsersTable.module.scss";

export default function UsersTable() {
  const {
    users,
    pagination,
    search,
    currentPage,
    loading,
    deletingId,
    error,
    handleSearch,
    handlePageChange,
    handleDeleteUser,
  } = useAdminUsers();

  const totalUsers = pagination?.totalUsers ?? 0;
  const limit = pagination?.limit ?? 10;
  const totalPages = pagination?.totalPages ?? 0;

  const startItem =
    totalUsers === 0
      ? 0
      : (currentPage - 1) * limit + 1;

  const endItem = Math.min(
    currentPage * limit,
    totalUsers
  );

  const handleDelete = async (
    id: string,
    email: string
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${email}? This action cannot be undone.`
    );

    if (!confirmed) return;

    await handleDeleteUser(id);
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className={styles.tableSection}>
      <div className={styles.tableHeader}>
        <div>
          <h2>Registered Users</h2>
          <p>View and manage platform user accounts.</p>
        </div>

        <div className={styles.searchBox}>
          <Search size={19} />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(event) =>
              handleSearch(event.target.value)
            }
          />
        </div>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Email Address</th>
              <th>Registration Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className={styles.emptyState}>
                  Loading users...
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td className={styles.userId}>
                    {user._id.slice(-8).toUpperCase()}
                  </td>

                  <td className={styles.email}>
                    {user.email}
                  </td>

                  <td className={styles.date}>
                    {formatDate(user.createdAt)}
                  </td>

                  <td>
                    <span
                      className={`${styles.status} ${
                        user.isActive
                          ? styles.active
                          : styles.inactive
                      }`}
                    >
                      {user.isActive ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </td>

                  <td>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() =>
                          handleDelete(user._id, user.email)
                        }
                        disabled={deletingId === user._id}
                        aria-label={`Delete ${user.email}`}
                        title="Delete user"
                      >
                        <Trash2 size={16} />

                        {deletingId === user._id
                          ? "DELETING..."
                          : "DELETE"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className={styles.emptyState}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span>
          Showing {startItem} - {endItem} of {totalUsers} users
        </span>

        <div className={styles.paginationActions}>
          <button
            type="button"
            disabled={currentPage <= 1 || loading}
            onClick={() =>
              handlePageChange(currentPage - 1)
            }
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <span>
            {currentPage} / {Math.max(1, totalPages)}
          </span>

          <button
            type="button"
            disabled={
              currentPage >= totalPages || loading
            }
            onClick={() =>
              handlePageChange(currentPage + 1)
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
