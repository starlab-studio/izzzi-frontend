import { useQuery } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";

export const useValidateInvitation = (token: string | null) => {
  return useQuery({
    queryKey: ["validateInvitation", token],
    queryFn: () => AuthService.validateInvitation(token!),
    enabled: !!token,
    retry: false,
  });
};
