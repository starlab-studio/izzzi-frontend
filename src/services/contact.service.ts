import { httpClientPublic, httpClientPrivate } from "@/lib/axios/clients";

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

export const ContactService = {
  // Public endpoint - no auth required
  async submitContactRequest(data: CreateContactRequestInput): Promise<{ id: string }> {
    const response = await httpClientPublic.post("/contact", data);
    return response.data.data;
  },

  // Super admin endpoints
  async getContactRequests(params?: {
    status?: ContactRequestStatus;
    limit?: number;
    offset?: number;
  }): Promise<ContactRequestsResponse> {
    const response = await httpClientPrivate.get("/contact", { params });
    return response.data.data;
  },

  async updateContactRequest(
    id: string,
    data: UpdateContactRequestInput
  ): Promise<ContactRequest> {
    const response = await httpClientPrivate.put(`/contact/${id}`, data);
    return response.data.data;
  },

  async deleteContactRequest(id: string): Promise<void> {
    await httpClientPrivate.delete(`/contact/${id}`);
  },

  async sendReply(
    contactRequestId: string,
    subject: string,
    message: string
  ): Promise<{ success: boolean }> {
    const response = await httpClientPrivate.post(`/contact/${contactRequestId}/reply`, {
      subject,
      message,
    });
    return response.data.data;
  },
};

