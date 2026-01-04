import axios from "axios";
import { ContactFormConfig, ContactFormData } from "@/types";

// Create a dedicated client for public contact requests
const contactClient = axios.create({
  baseURL: "/api",
  timeout: 10000,
  withCredentials: false,
});

export class ContactService {
    static async fetchContactFormConfig(): Promise<ContactFormConfig> {
        const { data } = await contactClient.get<ContactFormConfig>("/contact/config");
        return data;
    }

    static async submitContactRequest(payload: ContactFormData): Promise<{ id: string }> {
        const { data } = await contactClient.post("/contact", {
            firstName: payload.firstName,
            lastName: payload.lastName,
            email: payload.email,
            phone: payload.phone || undefined,
            organizationName: payload.organization || undefined,
            numberOfClasses: payload.approxClasses || undefined,
            message: payload.message,
        });
        return data.data;
    }
}