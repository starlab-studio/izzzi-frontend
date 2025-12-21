import { useTranslations } from "next-intl";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService, CreateSubjectResponse } from "@/services/subject.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useCreateSubject = (
    classId: string,
    options?: {
        onSuccess?: (data: CreateSubjectResponse) => void;
    }
) => {
    const t = useTranslations();
    const queryClient = useQueryClient();
    const { currentOrganizationId } = useCurrentOrganization();

    return useMutation({
        mutationFn: (payload: { 
            name: string; 
            instructorName?: string | null;
            instructorEmail?: string | null;
            firstCourseDate?: string | null;
            lastCourseDate?: string | null;
        }) => {
            if (!currentOrganizationId) {
                throw new Error("Organization ID is required");
            }
            return SubjectService.createSubject(classId, currentOrganizationId, payload);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["class", classId] });
            queryClient.invalidateQueries({ queryKey: ["subjects", classId] });
            toast.success("Matière créée avec succès !");
            options?.onSuccess?.(data);
        },
        onError: (error) => {
            handleApiError(error, t);
        },
    });
};
