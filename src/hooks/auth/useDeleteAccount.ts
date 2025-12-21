import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { UserService } from '@/services/user.service';

export const useDeleteAccount = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: () => UserService.deleteAccount(),
    onSuccess: () => {
      router.push('/signin');
    },
  });
};

