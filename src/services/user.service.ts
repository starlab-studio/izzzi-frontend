import { httpClientPrivate } from "@/lib/axios/clients";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl: string | null;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  memberships?: Array<{
    organizationId: string;
    role: string;
  }>;
}

export const UserService = {
  async getCurrentUser(): Promise<User> {
    const response = await httpClientPrivate.get("/users/me");
    return response.data.data;
  },
};
