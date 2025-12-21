import { httpClientPrivate } from "@/lib/axios/clients";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl: string | null;
  phoneNumber: string | null;
  lastLogin: string | null;
  status: string;
  role: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  firstname?: string;
  lastname?: string;
  email?: string;
  organizationId?: string;
  organizationName?: string;
}

export interface UpdatePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export const UserService = {
  async getCurrentUser(): Promise<User> {
    const response = await httpClientPrivate.get("/users/me");
    return response.data.data;
  },

  async getProfile(): Promise<User> {
    const response = await httpClientPrivate.get("/profile");
    return response.data.data;
  },

  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    const response = await httpClientPrivate.put("/profile", data);
    return response.data.data;
  },

  async updatePassword(data: UpdatePasswordRequest): Promise<void> {
    const response = await httpClientPrivate.put("/profile/password", data);
    return response.data.data;
  },

  async deleteAccount(): Promise<void> {
    const response = await httpClientPrivate.delete("/profile");
    return response.data.data;
  },
};
