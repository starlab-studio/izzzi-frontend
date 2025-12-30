import { useMutation, useQueryClient } from '@tanstack/react-query';
import { OrganizationService } from '@/services/organization.service';

export const useRemoveMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ organizationId, membershipId }: { organizationId: string; membershipId: string }) =>
      OrganizationService.removeMember(organizationId, membershipId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['organization-members', variables.organizationId] });
      queryClient.invalidateQueries({ queryKey: ['organization-stats', variables.organizationId] });
    },
  });
};
