import { httpClientPublic } from "@/lib/axios/clients";
import { ContactFormConfig, ContactFormData } from "@/types";

export async function fetchContactFormConfig(): Promise<ContactFormConfig> {
    try {
        const { data } = await httpClientPublic.get<ContactFormConfig>("/contact/config");
        return data;
    } catch (error) {
        console.error(`Error fetching contact form config : ${error}`);
        throw error;
    }
}

export async function submitContactRequest(payload: ContactFormData): Promise<void> {
    await httpClientPublic.post("/contact/requests", payload);
}