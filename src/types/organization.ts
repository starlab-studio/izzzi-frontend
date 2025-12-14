import { UserRole } from "./user";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  siren: string | null;
  siret: string | null;
  vatNumber: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Membership {
  id: string;
  organizationId: string;
  userId: string;
  role: UserRole;
  addedBy: string | null;
  status: "active" | "suspended" | "deleted";
  leftAt: string | null;
  createdAt: string;
  updatedAt: string;
  organization: {
    id: string;
    name: string;
    slug: string;
    siren: string | null;
    vatNumber: string | null;
    orwnerId: string;
  };
}
