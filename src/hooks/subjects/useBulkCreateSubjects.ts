import { useTranslations } from "next-intl";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { handleApiError } from "@/utils/handleApiError.utils";
import { SubjectService } from "@/services/subject.service";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { Subject } from "@/types/subject";

export interface BulkCreateSubjectsResponse {
    success: boolean;
    createdCount: number;
    errors: Array<{row: number; error: string}>;
    subjects?: any[];
}

export const useBulkCreateSubjects = (
    classId: string,
    options?: {
        onSuccess?: (data: BulkCreateSubjectsResponse, variables: Subject[]) => void;
    }
) => {
    const t = useTranslations();
    const queryClient = useQueryClient();
    const { currentOrganizationId } = useCurrentOrganization();

    return useMutation<BulkCreateSubjectsResponse, Error, Subject[]>({
        mutationFn: async (payloads: Subject[]) => {
            if (!currentOrganizationId) {
                throw new Error("Organization ID is required");
            }
            return SubjectService.bulkCreateSubjects(classId, currentOrganizationId, payloads);
        },
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["subjects", classId] });
            queryClient.invalidateQueries({ queryKey: ["class", classId] });
            
            if (data.createdCount > 0) {
                toast.success(`${data.createdCount} matière${data.createdCount > 1 ? 's' : ''} créée${data.createdCount > 1 ? 's' : ''} avec succès !`);
            }
            
            if (data.errors && data.errors.length > 0) {
                const errorMessages = data.errors.map(e => `Ligne ${e.row}: ${e.error}`).join('\n');
                toast.error(`Erreurs lors de l'import:\n${errorMessages}`, { duration: 5000 });
            }
            
            options?.onSuccess?.(data, variables);
        },
        onError: (error) => {
            handleApiError(error, t);
        },
    });
};