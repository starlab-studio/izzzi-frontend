import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService, UpdateProfileRequest } from '@/services/user.service';

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => UserService.updateProfile(data),
    onSuccess: () => {
      // Invalider la query de l'utilisateur actuel pour rafraîchir les données
      queryClient.invalidateQueries({ queryKey: ['current-user'] });
    },
  });
};

