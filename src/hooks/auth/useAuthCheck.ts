import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";

export function useAuthCheck() {
  const router = useRouter();
  const { data: user, isLoading, isError, error } = useCurrentUser();

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      console.log("Auth check failed:", error);
      router.replace("/auth/authenticate?tab=signin");
    }
  }, [isLoading, isError, user, error, router]);

  return {
    isChecking: isLoading,
    isAuthenticated: !!user && !isError,
  };
}
