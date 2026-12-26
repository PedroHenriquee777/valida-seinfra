export type User = {
  name: string;
  department: string;
  role: string;
};

export type UserRole = "admin" | "analyst" | "inspector" | "supervisor";

export type UserStatus = "active" | "inactive";

export type UserRoleFilter = UserRole | "";
export type UserStatusFilter = UserStatus | "";

export type UserRecord = {
  id: string;
  name: string;
  department: string;
  role: UserRole;
  status: UserStatus;
  lastAccessAt: string;
};

export type UserStats = {
  active: number;
  inactive: number;
  total: number;
  companies: number;
  admins: number;
};
