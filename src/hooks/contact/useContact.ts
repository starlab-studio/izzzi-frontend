import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { ContactService } from "@/services/contactService";
import { ContactFormData } from "@/types";

export const useContact = (options?: { onSuccess?: () => void }) => {
    const t = useTranslations();

    return useMutation({
        mutationFn: (data: ContactFormData) => ContactService.submitContactRequest(data),
        onSuccess: () => {
            if (options?.onSuccess) {
                options.onSuccess();
            }
        },
        onError: (error) => handleApiError(error, t),
    });
};