import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { handleApiError } from "@/utils/handleApiError.utils";
import { listSubjects } from "@/lib/api/subjects";
import { Subject } from "@/types/subject";

export const useListSubjects = (
    classId: string,
    options?: { onSuccess?: (data: Subject[]) => void }
) => {
    const t = useTranslations();

    return useQuery({
        queryKey: ["subjects", classId],
        queryFn: async () => {
            try {
                const data = await listSubjects(classId);
                options?.onSuccess?.(data);
                return data;
            } catch (error) {
                handleApiError(error as unknown, t);
                throw error;
            }
        },
    });
};