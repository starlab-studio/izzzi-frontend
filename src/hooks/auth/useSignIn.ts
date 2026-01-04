import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AuthService, ISignInCreadentials } from "@/services/auth.service";
import { OrganizationService } from "@/services/organization.service";

export const useSignIn = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: ISignInCreadentials) =>
      AuthService.signin(credentials),
    onSuccess: (data) => {
      // Invalidate user cache to fetch fresh user data
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
      
      queryClient.prefetchQuery({
        queryKey: ["user-memberships"],
        queryFn: () => OrganizationService.getUserMemberships(),
      });

      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing in:", error);
    },
  });
};
