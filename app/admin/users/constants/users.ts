
export interface AdminUser {
  id: string;
  email: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}

export const USERS_DATA: AdminUser[] = [
  {
    id: "USR-001",
    email: "rahul@gmail.com",
    status: "ACTIVE",
    createdAt: "22 Dec 2026",
  },
  {
    id: "USR-002",
    email: "priya@gmail.com",
    status: "ACTIVE",
    createdAt: "21 Dec 2026",
  },
  {
    id: "USR-003",
    email: "amit@gmail.com",
    status: "INACTIVE",
    createdAt: "20 Dec 2026",
  },
  {
    id: "USR-004",
    email: "sneha@gmail.com",
    status: "ACTIVE",
    createdAt: "19 Dec 2026",
  },
  {
    id: "USR-005",
    email: "arjun@gmail.com",
    status: "ACTIVE",
    createdAt: "18 Dec 2026",
  },
];

export const USERS_KPI = [
  {
    id: "total",
    label: "Total Users",
    value: USERS_DATA.length,
    description: "Total registered accounts",
    icon: "Users",
  },
  {
    id: "active",
    label: "Active Users",
    value: USERS_DATA.filter(
      (user) => user.status === "ACTIVE"
    ).length,
    description: "Currently active accounts",
    icon: "UserCheck",
  },
  {
    id: "inactive",
    label: "Inactive Users",
    value: USERS_DATA.filter(
      (user) => user.status === "INACTIVE"
    ).length,
    description: "Inactive accounts",
    icon: "UserX",
  },
];
