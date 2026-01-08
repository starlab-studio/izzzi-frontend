import { useQuery } from "@tanstack/react-query";
import { SubscriptionService } from "@/services/subscription.service";
import { useCurrentOrganization } from "../organization/useCurrentOrganization";

export interface PaymentConfirmation {
  planName: string;
  billingPeriod: "monthly" | "annual";
  amountPaid: number;
  amountFormatted: string;
  paymentType: "subscription" | "quantity_update";
  paymentMethod: {
    last4: string;
    brand: string;
  };
  nextPaymentDate: string;
  invoicePdfUrl: string | null;
  hostedInvoiceUrl: string | null;
}

export function usePaymentConfirmation() {
  const { currentOrganizationId } = useCurrentOrganization();

  return useQuery<PaymentConfirmation>({
    queryKey: ["payment-confirmation", currentOrganizationId],
    queryFn: () =>
      SubscriptionService.getPaymentConfirmation(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 1 * 60 * 1000,
  });
}
