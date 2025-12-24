import { useMutation, useQueryClient } from '@tanstack/react-query';
import { OrganizationService } from '@/services/organization.service';
import { UserRole } from '@/types/user';

export const useUpdateMemberRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      organizationId,
      membershipId,
      role,
    }: {
      organizationId: string;
      membershipId: string;
      role: UserRole;
    }) => OrganizationService.updateMemberRole(organizationId, membershipId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['organization-members', variables.organizationId] });
    },
  });
};
