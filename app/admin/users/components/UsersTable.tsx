
"use client";

import { useState } from "react";
import {
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  USERS_DATA,
  AdminUser,
} from "../constants/users";

import styles from "./UsersTable.module.scss";

const ITEMS_PER_PAGE = 5;

export default function UsersTable() {
  const [users, setUsers] = useState<AdminUser[]>(USERS_DATA);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    return (
      user.email.toLowerCase().includes(query) ||
      user.id.toLowerCase().includes(query) ||
      user.status.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    setUsers((previous) =>
      previous.filter((user) => user.id !== id)
    );

    setCurrentPage((page) =>
      Math.min(
        page,
        Math.max(
          1,
          Math.ceil(
            (filteredUsers.length - 1) / ITEMS_PER_PAGE
          )
        )
      )
    );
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
              <th>User ID</th>
              <th>Email Address</th>
              <th>Registration Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <tr key={user.id}>
                  <td className={styles.userId}>
                    {user.id}
                  </td>

                  <td className={styles.email}>
                    {user.email}
                  </td>

                  <td className={styles.date}>
                    {user.createdAt}
                  </td>

                  <td>
                    <span
                      className={`${styles.status} ${
                        user.status === "ACTIVE"
                          ? styles.active
                          : styles.inactive
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => handleDelete(user.id)}
                        aria-label={`Delete ${user.email}`}
                        title="Delete user"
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
          Showing{" "}
          {filteredUsers.length === 0
            ? 0
            : (currentPage - 1) * ITEMS_PER_PAGE + 1}
          {" - "}
          {Math.min(
            currentPage * ITEMS_PER_PAGE,
            filteredUsers.length
          )}{" "}
          of {filteredUsers.length} users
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
