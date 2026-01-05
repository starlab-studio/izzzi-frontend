export interface ContactFormData {
    organization: string;
    lastName: string;
    firstName: string;
    email: string;
    phone: string;
    approxClasses: number;
    message: string;
    wantsCallback: boolean;
}

export interface ContactFormConfig {
    defaultApproxClasses?: number;
    organizationPlaceholder?: string;
    messagePlaceholder?: string;
}

export enum ContactRequestStatus {
  PENDING = "pending",
  IN_PROGRESS = "in_progress",
  RESOLVED = "resolved",
  ARCHIVED = "archived",
}

export interface ContactRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  organizationName: string | null;
  numberOfClasses: number | null;
  message: string;
  status: ContactRequestStatus;
  notes: string | null;
  processedBy: string | null;
  processedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactRequestInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  organizationName?: string;
  numberOfClasses?: number;
  message: string;
}

export interface UpdateContactRequestInput {
  status?: ContactRequestStatus;
  notes?: string;
}

export interface ContactRequestsResponse {
  data: ContactRequest[];
  total: number;
  limit: number;
  offset: number;
}