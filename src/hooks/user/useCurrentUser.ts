import { useQuery } from "@tanstack/react-query";
import { UserService, User } from "@/services/user.service";

export function useCurrentUser() {
  return useQuery<User>({
    queryKey: ["current-user"],
    queryFn: () => UserService.getCurrentUser(),
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });
}

export function useUserFullName() {
  const { data: user } = useCurrentUser();
  if (!user) return "";
  return `${user.firstName} ${user.lastName}`;
}
