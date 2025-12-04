import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { listSubjects } from "@/lib/api/subjects";
import { Subject } from "@/types/subject";

export const useListSubjects = (
    classId: string,
    options?: { onSuccess?: (data: Subject[], variables: void, context: unknown) => void }
) => {
    const t = useTranslations();

    return useMutation({
        mutationFn: () => listSubjects(classId),
        onSuccess: (data, variables, context) => {
            options?.onSuccess?.(data, variables, context);
        },
        onError: (error) => {
            handleApiError(error, t);
        },
    });
};