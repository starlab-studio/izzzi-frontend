import { useQuery } from "@tanstack/react-query";
import { SubjectService } from "@/services/subject.service";
import { ClassSubjectDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useSubjectsByClass = (classId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const isValidClassId =
    classId &&
    classId !== "new" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      classId
    );

  return useQuery<ClassSubjectDetails[]>({
    queryKey: ["subjects", classId, currentOrganizationId],
    queryFn: () =>
      SubjectService.getSubjectsByClass(classId!, currentOrganizationId!),
    enabled: !!isValidClassId && !!currentOrganizationId,
  });
};
