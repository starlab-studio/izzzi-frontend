import { useMutation } from '@tanstack/react-query';
import { UserService, UpdatePasswordRequest } from '@/services/user.service';

export const useUpdatePassword = () => {
  return useMutation({
    mutationFn: (data: UpdatePasswordRequest) => UserService.updatePassword(data),
  });
};

