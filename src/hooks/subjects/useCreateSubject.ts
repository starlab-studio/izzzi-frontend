import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { createSubject, CreateSubjectResponse } from "@/lib/api/subjects";
import { Subject } from "@/types/subject";

export const useCreateSubject = (
    classId: string,
    options?: {
        onSuccess?: (data: CreateSubjectResponse, variables: Subject, context: unknown) => void;
    }
) => {
    const t = useTranslations();

    return useMutation({
        mutationFn: (payload: Subject) => createSubject(classId, payload),
        onSuccess: (data, variables, context) => {
            options?.onSuccess?.(data, variables, context);
        },
        onError: (error) => {
            handleApiError(error, t);
        },
    });
};
