import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import "./admin.scss";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="adminLayout">
      <Sidebar />

      <div className="adminMain">
        <Header />

        <div className="adminContent">
          {children}
        </div>
      </div>
    </main>
  );
}