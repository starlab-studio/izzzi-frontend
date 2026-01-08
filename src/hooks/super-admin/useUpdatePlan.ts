import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SuperAdminService } from "@/services/super-admin.service";
import type { PlanListItem } from "@/types/super-admin";
import toast from "react-hot-toast";

export const useUpdatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ planId, data }: { planId: string; data: Partial<PlanListItem> }) =>
      SuperAdminService.updatePlan(planId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["super-admin", "plans"] });
      toast.success("Plan mis à jour avec succès");
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || "Erreur lors de la mise à jour du plan";
      toast.error(message);
    },
  });
};

