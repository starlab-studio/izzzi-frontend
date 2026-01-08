import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { BillingPeriod } from "@/types/subscription";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";
import toast from "react-hot-toast";
import { useAnalytics } from "@/hooks/useAnalytics";

export interface CreateSubscriptionInput {
  planId: string;
  quantity: number;
  billingPeriod: BillingPeriod;
}

export interface UseStripeCheckoutReturn {
  initiateCheckout: (
    subscriptionData: CreateSubscriptionInput
  ) => Promise<string | null>;
  isProcessing: boolean;
  error: string | null;
}

export function useStripeCheckout(): UseStripeCheckoutReturn {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();
  const analytics = useAnalytics();

  const initiateCheckout = async (
    subscriptionData: CreateSubscriptionInput
  ): Promise<string | null> => {
    if (!currentOrganizationId) {
      setError("Organisation non trouvée");
      return null;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const response = await SubscriptionService.createSubscription(
        currentOrganizationId,
        subscriptionData
      );

      if (response.requiresPayment && response.stripeClientSecret) {
        // Track checkout started
        analytics.billing.checkoutStarted({
          plan: response.subscription.planName || subscriptionData.planId,
          billingPeriod:
            subscriptionData.billingPeriod === "annual" ? "yearly" : "monthly",
          totalAmount: response.subscription.totalPriceCents / 100,
        });

        sessionStorage.setItem(
          "stripeClientSecret",
          response.stripeClientSecret
        );
        sessionStorage.setItem(
          "subscriptionData",
          JSON.stringify({
            subscriptionId: response.subscription.id,
            planId: response.subscription.planId,
            planName: response.subscription.planName,
            quantity: response.subscription.quantity,
            totalPriceCents: response.subscription.totalPriceCents,
            billingPeriod: subscriptionData.billingPeriod,
          })
        );

        router.push("/dashboard/admin/subscription/checkout");
        return response.stripeClientSecret;
      }

      if (!response.requiresPayment) {
        queryClient.invalidateQueries({
          queryKey: ["current-subscription", currentOrganizationId],
        });
        queryClient.invalidateQueries({
          queryKey: ["active-subscription", currentOrganizationId],
        });
        queryClient.invalidateQueries({
          queryKey: ["billing-portal-link", currentOrganizationId],
        });
        await queryClient.refetchQueries({
          queryKey: ["billing-portal-link", currentOrganizationId],
        });
        toast.success("Abonnement créé avec succès");
        router.push("/dashboard/admin/subscription");
        return null;
      }

      setError("Aucun client secret Stripe disponible");
      return null;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Erreur lors de la création de l'abonnement";
      setError(errorMessage);
      toast.error(errorMessage);
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    initiateCheckout,
    isProcessing,
    error,
  };
}
