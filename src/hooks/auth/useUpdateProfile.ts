import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService, UpdateProfileRequest } from '@/services/user.service';

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => UserService.updateProfile(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['current-user'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['user-memberships'] });
      // Invalidate specific organization if organizationId was provided
      if (variables.organizationId) {
        queryClient.invalidateQueries({ queryKey: ['organization', variables.organizationId] });
      }
    },
  });
};

