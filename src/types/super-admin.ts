export interface DashboardStats {
  totalOrganizations: number;
  totalUsers: number;
  totalClasses: number;
  activeSubscriptions: number;
  pendingContactRequests: number;
  mrr: number;
  arr: number;
}

export interface OrganizationListItem {
  id: string;
  name: string;
  slug: string;
  membersCount: number;
  createdAt: string;
}

export interface OrganizationMember {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

export interface OrganizationDetails {
  id: string;
  name: string;
  slug: string;
  siren: string | null;
  siret: string | null;
  vatNumber: string | null;
  createdAt: string;
  members: OrganizationMember[];
  membersCount: number;
  classesCount: number;
  subscription: {
    id: string;
    planName: string;
    status: string;
    quantity: number;
    billingPeriod: string;
    totalPriceCents: number;
    currentPeriodStart: string | null;
    currentPeriodEnd: string | null;
  } | null;
}

export interface PlanListItem {
  id: string;
  name: string;
  displayPrice: string;
  priceSubtext: string | null;
  basePriceCents: number;
  trialPeriodDays: number;
  isFree: boolean;
  variant: string;
  isActive: boolean;
  displayOrder: number;
  featuresCount: number;
  pricingTiersCount: number;
  createdAt: string;
}

export interface SubscriptionListItem {
  id: string;
  organizationId: string;
  organizationName: string;
  planName: string;
  status: string;
  quantity: number;
  billingPeriod: string;
  totalPriceCents: number;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

