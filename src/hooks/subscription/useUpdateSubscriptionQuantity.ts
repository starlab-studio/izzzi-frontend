import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

interface UpdateQuantityParams {
  subscriptionId: string;
  quantity: number;
}

interface UpdateQuantityResponse {
  subscription: {
    id: string;
    planId: string;
    planName: string;
    status: string;
    quantity: number;
    currentPeriodStart: string;
    currentPeriodEnd: string;
  };
  previousQuantity: number;
  newQuantity: number;
  previousPriceCents: number;
  newPriceCents: number;
  priceDifferenceCents: number;
  isUpgrade: boolean;
  effectiveDate: string;
  prorationApplied: boolean;
  requiresPayment: boolean;
  amountDueCents?: number;
  stripeClientSecret?: string;
  billingPeriod: "monthly" | "annual";
}

export function useUpdateSubscriptionQuantity() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { currentOrganizationId } = useCurrentOrganization();

  return useMutation<UpdateQuantityResponse, Error, UpdateQuantityParams>({
    mutationFn: ({ subscriptionId, quantity }) =>
      SubscriptionService.updateQuantity(
        currentOrganizationId!,
        subscriptionId,
        quantity
      ),
    onSuccess: (data) => {
      if (data.requiresPayment && data.stripeClientSecret) {
        sessionStorage.setItem("stripeClientSecret", data.stripeClientSecret);
        sessionStorage.setItem(
          "subscriptionData",
          JSON.stringify({
            subscriptionId: data.subscription.id,
            planId: data.subscription.planId,
            planName: data.subscription.planName,
            quantity: data.newQuantity,
            totalPriceCents: data.amountDueCents,
            billingPeriod: data.billingPeriod,
            isQuantityUpdate: true,
            previousQuantity: data.previousQuantity,
            newQuantity: data.newQuantity,
          })
        );
        router.push("/dashboard/admin/subscription/checkout");
      } else {
        queryClient.invalidateQueries({
          queryKey: ["current-subscription", currentOrganizationId],
        });
        queryClient.invalidateQueries({
          queryKey: ["active-subscription", currentOrganizationId],
        });
        queryClient.invalidateQueries({
          queryKey: ["billing-portal-link", currentOrganizationId],
        });
      }
    },
  });
}
