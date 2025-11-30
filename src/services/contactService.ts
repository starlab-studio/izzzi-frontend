import { httpClientPublic } from "@/lib/axios/clients";
import { ContactFormConfig, ContactFormData } from "@/types";

export class ContactService {
    static async fetchContactFormConfig(): Promise<ContactFormConfig> {
        const { data } = await httpClientPublic.get<ContactFormConfig>("/contact/config");
        return data;
    }

    static async submitContactRequest(payload: ContactFormData): Promise<void> {
        await httpClientPublic.post("/contact/requests", payload);
    }
}