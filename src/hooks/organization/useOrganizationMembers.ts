import { useQuery } from '@tanstack/react-query';
import { OrganizationService, OrganizationMember } from '@/services/organization.service';

export const useOrganizationMembers = (organizationId: string | null) => {
  return useQuery<OrganizationMember[]>({
    queryKey: ['organization-members', organizationId],
    queryFn: () => OrganizationService.getOrganizationMembers(organizationId!),
    enabled: !!organizationId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};
