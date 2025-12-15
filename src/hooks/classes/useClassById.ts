import { useQuery } from "@tanstack/react-query";

import { ClassService } from "@/services/class.service";
import { CreateClassResponse } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";

export const useClassById = (classId: string | null) => {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<CreateClassResponse>({
    queryKey: ["class", classId, currentOrganizationId],
    queryFn: () => ClassService.getClassById(classId!, currentOrganizationId!),
    enabled: !!classId && !!currentOrganizationId,
  });
};

