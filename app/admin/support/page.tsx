
import SupportKpi from "./components/SupportKpi";
import SupportTable from "./components/SupportTable";

import "./support.scss";

export default function AdminSupportPage() {
  return (
    <section className="supportPage">
      <div className="adminPageHeading">
        <h1>Support</h1>
        <p>
          Manage user queries, track support requests and handle reported issues.
        </p>
      </div>

      <SupportKpi />

      <SupportTable />
    </section>
  );
}
