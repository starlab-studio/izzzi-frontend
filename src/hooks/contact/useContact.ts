import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { handleApiError } from "@/utils/handleApiError.utils";
import { ContactService } from "@/services/contactService";
import { ContactFormData } from "@/types";
import ApiRoutes from "@/constants/routes";

export const useContact = () => {
    const router = useRouter();
    const t = useTranslations();

    return useMutation({
        mutationFn: (data: ContactFormData) => ContactService.submitContactRequest(data),
        onSuccess: () => {
            router.push(ApiRoutes.CONTACT_SUCCESS);
        },
        onError: (error) => handleApiError(error, t),
    });
};