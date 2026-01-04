import { useQuery } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { UserService, User } from "@/services/user.service";
import { isPublicPage } from "@/utils/route.utils";

export function useCurrentUser() {
  const pathname = usePathname();
  const isOnPublicPage = isPublicPage(pathname);

  return useQuery<User>({
    queryKey: ["current-user"],
    queryFn: () => UserService.getCurrentUser(),
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
    enabled: !isOnPublicPage,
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
