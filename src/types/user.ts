export type UserRole = "admin" | "learning_manager" | "super_admin";

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  avatarUrl: string | null;
  lastLogin: string | null;
  status: "pending" | "active" | "suspended" | "deleted";
  createdAt: string;
  updatedAt: string;
  memberships: {
    organizationId: string;
    role: UserRole;
  }[];
}
