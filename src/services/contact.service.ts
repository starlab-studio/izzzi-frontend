import { httpClientPublic, httpClientPrivate } from "@/lib/axios/clients";
import type {
  ContactRequestStatus,
  ContactRequest,
  CreateContactRequestInput,
  UpdateContactRequestInput,
  ContactRequestsResponse,
} from "@/types/contact";

export const ContactService = {
  async submitContactRequest(data: CreateContactRequestInput): Promise<{ id: string }> {
    const response = await httpClientPublic.post("/contact", data);
    return response.data.data;
  },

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

