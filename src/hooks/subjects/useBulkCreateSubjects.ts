import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { bulkCreateSubjects, BulkCreateSubjectsResponse } from "@/lib/api/subjects";
import { Subject } from "@/types/subject";

export const useBulkCreateSubjects = (
    classId: string,
    options?: {
        onSuccess?: (data: BulkCreateSubjectsResponse, variables: Subject[], context: unknown) => void;
    }
) => {
    const t = useTranslations();

    return useMutation({
        mutationFn: (payloads: Subject[]) => bulkCreateSubjects(classId, payloads),
        onSuccess: (data, variables, context) => {
            options?.onSuccess?.(data, variables, context);
        },
        onError: (error) => {
            handleApiError(error, t);
        },
    });
};