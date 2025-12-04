import { useQuery } from '@tanstack/react-query';
import { UserService, User } from '@/services/user.service';

export function useCurrentUser() {
  const query = useQuery<User>({
    queryKey: ['current-user'],
    queryFn: () => UserService.getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return query;
}

