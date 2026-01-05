import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import {
  AuthService,
  CompleteGoogleRegistrationData,
} from "@/services/auth.service";
import { OrganizationService } from "@/services/organization.service";

export const useGoogleAuth = () => {
  const initiateGoogleAuth = () => {
    AuthService.initiateGoogleAuth();
  };

  return {
    initiateGoogleAuth,
  };
};

export const useGoogleCompleteRegistration = (options?: {
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CompleteGoogleRegistrationData) =>
      AuthService.completeGoogleRegistration(data),
    onSuccess: (data) => {
      queryClient.prefetchQuery({
        queryKey: ["user-memberships"],
        queryFn: () => OrganizationService.getUserMemberships(),
      });

      options?.onSuccess?.();
    },
    onError: (error) => {
      console.error("Error completing Google registration:", error);
    },
  });
};
