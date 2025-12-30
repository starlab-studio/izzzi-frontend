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
  
  const capitalizeFirstLetter = (str: string) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };
  
  const firstName = capitalizeFirstLetter(user.firstName);
  const lastName = capitalizeFirstLetter(user.lastName);
  
  return `${firstName} ${lastName}`;
}
