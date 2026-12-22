
import UsersKpi from "./components/UsersKpi";
import UsersTable from "./components/UsersTable";

import "./users.scss";

export default function AdminUsersPage() {
  return (
    <section className="usersPage">
      <div className="adminPageHeading">
        <h1>Users</h1>
        <p>
          Manage registered users and monitor account activity.
        </p>
      </div>

      <UsersKpi />
      <UsersTable />
    </section>
  );
}
