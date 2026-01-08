import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useOrganizationStore } from "@/store/organization.store";
import { useUserStore } from "@/store/user.store";
import { useAnalytics } from "@/hooks/useAnalytics";

interface UseLogoutOptions {
  redirectTo?: string;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
}

export const useLogout = (options?: UseLogoutOptions) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setInvitationToken, setInvitationEmail } = useAuthStore();
  const { clearOrganization } = useOrganizationStore();
  const userStore = useUserStore();
  const analytics = useAnalytics();

  const cleanupAndRedirect = () => {
    queryClient.clear();

    setInvitationToken(null);
    setInvitationEmail(null);
    clearOrganization();

    // Reset PostHog identification
    analytics.reset();

    if (typeof userStore.clearUser === "function") {
      userStore.clearUser();
    }

    if (typeof window !== "undefined") {
      sessionStorage.removeItem("auth-store");

      window.location.href =
        options?.redirectTo ?? "/auth/authenticate?tab=signin";
    } else {
      router.push(options?.redirectTo ?? "/auth/authenticate?tab=signin");
    }
  };

  return useMutation({
    mutationFn: AuthService.logout,
    onSuccess: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      cleanupAndRedirect();
      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Logout error:", error);
      cleanupAndRedirect();
      options?.onError?.(error);
    },
  });
};
