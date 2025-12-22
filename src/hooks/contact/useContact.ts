import { useMutation } from "@tanstack/react-query";
import { ContactService } from "@/services/contactService";
import { ContactFormData } from "@/types";

export const useContact = (options?: { onSuccess?: () => void }) => {
    return useMutation({
        mutationFn: (data: ContactFormData) => ContactService.submitContactRequest(data),
        onSuccess: () => {
            if (options?.onSuccess) {
                options.onSuccess();
            }
        },
        onError: (error) => console.error("Error:", error),
    });
};