import { useQuery } from '@tanstack/react-query';
import { OrganizationService, OrganizationStats } from '@/services/organization.service';

export const useOrganizationStats = (organizationId: string | null) => {
  return useQuery<OrganizationStats>({
    queryKey: ['organization-stats', organizationId],
    queryFn: () => OrganizationService.getOrganizationStats(organizationId!),
    enabled: !!organizationId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
