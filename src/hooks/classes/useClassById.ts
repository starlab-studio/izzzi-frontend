import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClassService } from "@/services/class.service";
import { ClassDetails } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClassById = (classId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();

  const isValidClassId =
    classId &&
    classId !== "new" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      classId
    );

  const query = useQuery<{ success: boolean; data: ClassDetails }>({
    queryKey: ["class", classId, currentOrganizationId],
    queryFn: () => ClassService.getClassById(classId!, currentOrganizationId!),
    enabled: !!isValidClassId && !!currentOrganizationId,
  });

  useEffect(() => {
    if (query.error) {
      console.error(`Error fetching class ${classId}:`, query.error);
    }
  }, [query.error, classId]);

  return query;
};
