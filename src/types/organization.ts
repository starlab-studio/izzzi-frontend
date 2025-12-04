export interface Organization {
  id: number;
  name: string;
  slug: string;
  siren?: string;
  siret?: string;
  tvaNumber?: string;
  address?: string;
  phone?: string;
  isActive: boolean;
  ownerId: number;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'super_admin' | 'learning_manager';

export interface OrganizationMembership {
  organizationId: number;
  userId: number;
  role: UserRole;
  invitedByUserId: number | null;
  joinedAt: string;
  isActive: boolean;
  organization: Organization;
}

