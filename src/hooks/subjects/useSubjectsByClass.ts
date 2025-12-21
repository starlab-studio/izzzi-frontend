import { useQuery } from "@tanstack/react-query";
import { SubjectService } from "@/services/subject.service";
import { ClassSubjectDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useSubjectsByClass = (classId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<ClassSubjectDetails[]>({
    queryKey: ["subjects", classId, currentOrganizationId],
    queryFn: () => SubjectService.getSubjectsByClass(classId!, currentOrganizationId!),
    enabled: !!classId && !!currentOrganizationId,
  });
};

