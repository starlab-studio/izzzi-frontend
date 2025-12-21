import type { UserStatus } from "@/utils/status.utils";

// Le backend retourne GlobalRole | null pour les utilisateurs
export type GlobalRole = "SUPER_ADMIN" | "PLATFORM_ADMIN" | null;

export interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  avatarUrl: string | null;
  lastLogin: string | null;
  status: UserStatus;
  role: GlobalRole;
  createdAt: string;
  updatedAt: string;
}

export const mockUsers: AdminUser[] = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@example.com",
    phoneNumber: "+33612345678",
    avatarUrl: null,
    lastLogin: "2025-01-15T10:30:00Z",
    status: "active",
    role: null,
    createdAt: "2024-01-10T08:00:00Z",
    updatedAt: "2025-01-15T10:30:00Z",
  },
  {
    id: "2",
    firstName: "Marie",
    lastName: "Martin",
    email: "marie.martin@example.com",
    phoneNumber: "+33623456789",
    avatarUrl: null,
    lastLogin: "2025-01-14T14:20:00Z",
    status: "active",
    role: "PLATFORM_ADMIN",
    createdAt: "2024-02-15T09:15:00Z",
    updatedAt: "2025-01-14T14:20:00Z",
  },
  {
    id: "3",
    firstName: "Pierre",
    lastName: "Bernard",
    email: "pierre.bernard@example.com",
    phoneNumber: null,
    avatarUrl: null,
    lastLogin: null,
    status: "pending",
    role: null,
    createdAt: "2025-01-12T11:00:00Z",
    updatedAt: "2025-01-12T11:00:00Z",
  },
  {
    id: "4",
    firstName: "Sophie",
    lastName: "Dubois",
    email: "sophie.dubois@example.com",
    phoneNumber: "+33634567890",
    avatarUrl: null,
    lastLogin: "2025-01-13T16:45:00Z",
    status: "active",
    role: null,
    createdAt: "2024-03-20T10:30:00Z",
    updatedAt: "2025-01-13T16:45:00Z",
  },
  {
    id: "5",
    firstName: "Luc",
    lastName: "Moreau",
    email: "luc.moreau@example.com",
    phoneNumber: "+33645678901",
    avatarUrl: null,
    lastLogin: "2025-01-10T09:00:00Z",
    status: "suspended",
    role: null,
    createdAt: "2024-04-05T08:20:00Z",
    updatedAt: "2025-01-08T12:00:00Z",
  },
  {
    id: "6",
    firstName: "Emma",
    lastName: "Lefebvre",
    email: "emma.lefebvre@example.com",
    phoneNumber: "+33656789012",
    avatarUrl: null,
    lastLogin: "2025-01-15T08:30:00Z",
    status: "active",
    role: "PLATFORM_ADMIN",
    createdAt: "2023-12-01T07:00:00Z",
    updatedAt: "2025-01-15T08:30:00Z",
  },
  {
    id: "7",
    firstName: "Thomas",
    lastName: "Garcia",
    email: "thomas.garcia@example.com",
    phoneNumber: null,
    avatarUrl: null,
    lastLogin: "2025-01-11T13:15:00Z",
    status: "active",
    role: null,
    createdAt: "2024-05-10T11:45:00Z",
    updatedAt: "2025-01-11T13:15:00Z",
  },
  {
    id: "8",
    firstName: "Julie",
    lastName: "Roux",
    email: "julie.roux@example.com",
    phoneNumber: "+33667890123",
    avatarUrl: null,
    lastLogin: null,
    status: "pending",
    role: null,
    createdAt: "2025-01-14T15:00:00Z",
    updatedAt: "2025-01-14T15:00:00Z",
  },
];
