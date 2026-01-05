import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AuthService, ISignInCreadentials } from "@/services/auth.service";
import { OrganizationService } from "@/services/organization.service";
import { useAnalytics } from "@/hooks/useAnalytics";

export const useSignIn = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();
  const analytics = useAnalytics();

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

      // Track login completed
      analytics.auth.loginCompleted("email");
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error signing in:", error);
      // Track login failed
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      analytics.auth.loginFailed("email", errorMessage);
    },
  });
};
