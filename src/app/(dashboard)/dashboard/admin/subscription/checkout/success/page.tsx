"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { MoveUpLeft, Check, Download } from "lucide-react";
import { Spinner } from "@/components/ui";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { usePaymentConfirmation } from "@/hooks/subscription/usePaymentConfirmation";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage } from "@/lib/helpers/errorHandler";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { currentOrganizationId } = useCurrentOrganization();
  const {
    data: paymentConfirmation,
    isLoading,
    error,
  } = usePaymentConfirmation();

  useEffect(() => {
    if (paymentConfirmation && currentOrganizationId) {
      queryClient.invalidateQueries({
        queryKey: ["current-subscription", currentOrganizationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-subscription", currentOrganizationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["billing-portal-link", currentOrganizationId],
      });
      queryClient.refetchQueries({
        queryKey: ["billing-portal-link", currentOrganizationId],
      });
    }
  }, [paymentConfirmation, currentOrganizationId, queryClient]);

  useEffect(() => {
    if (!isLoading && error && currentOrganizationId) {
      const errorMessage = getErrorMessage(error, () => "");
      if (errorMessage?.includes("SUBSCRIPTION_NOT_FOUND")) {
        router.push("/dashboard/admin/subscription");
      }
    }
  }, [isLoading, error, router, currentOrganizationId]);

  const handleBack = () => {
    router.push("/dashboard/admin/subscription");
  };

  const handleDownloadInvoice = () => {
    if (paymentConfirmation?.invoicePdfUrl) {
      window.open(paymentConfirmation.invoicePdfUrl, "_blank");
    } else if (paymentConfirmation?.hostedInvoiceUrl) {
      window.open(paymentConfirmation.hostedInvoiceUrl, "_blank");
    }
  };

  const handleGoToDashboard = () => {
    router.push("/dashboard");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatPaymentMethod = (paymentMethod: {
    last4: string;
    brand: string;
  }) => {
    const brandMap: Record<string, string> = {
      visa: "Visa",
      mastercard: "Mastercard",
      amex: "American Express",
      discover: "Discover",
      jcb: "JCB",
      diners: "Diners Club",
      unionpay: "UnionPay",
    };

    const brandName = brandMap[paymentMethod.brand.toLowerCase()] || "Carte";
    return `**** **** **** ${paymentMethod.last4} (${brandName})`;
  };

  const formatBillingPeriod = (period: "monthly" | "annual") => {
    return period === "annual" ? "Paiement annuel" : "Paiement mensuel";
  };

  if (isLoading) {
    return (
      <RoleGuard allowedRoles={["admin"]}>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Spinner message="Chargement de la confirmation..." />
        </div>
      </RoleGuard>
    );
  }

  if (error && !paymentConfirmation) {
    return (
      <RoleGuard allowedRoles={["admin"]}>
        <div className="min-h-screen bg-background">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8">
            <ErrorAlert
              title="Erreur"
              message={
                getErrorMessage(error, () => "") ||
                "Une erreur est survenue lors du chargement de la confirmation de paiement"
              }
            />
            <button
              onClick={handleBack}
              className="mt-4 text-content underline"
            >
              Retour à l'abonnement
            </button>
          </div>
        </div>
      </RoleGuard>
    );
  }

  if (!paymentConfirmation) {
    return null;
  }

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8">
          {/* Back button */}
          <div className="flex items-center gap-[13px] mb-[24px]">
            <button
              onClick={handleBack}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                <MoveUpLeft className="w-4 h-4 text-content" />
              </div>
              <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
                Retour
              </span>
            </button>
          </div>

          {/* Title and subtitle */}
          <div className="text-center mb-12">
            <h1 className="font-title text-2xl text-content font-bold mb-4">
              {paymentConfirmation.paymentType === "quantity_update"
                ? "Mise à jour de votre abonnement confirmée !"
                : "Paiement confirmé !"}
            </h1>
            <p className="font-content text-base md:text-lg text-content">
              {paymentConfirmation.paymentType === "quantity_update" ? (
                <>
                  La mise à jour de votre nombre de classes a bien été
                  appliquée.
                </>
              ) : (
                <>
                  Vous êtes passé au plan {paymentConfirmation.planName}. Merci
                  pour votre confiance.
                </>
              )}
            </p>
          </div>

          {/* Two cards side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left card - Subscription details */}
            <div className="bg-white rounded-lg p-8">
              <div className="mb-6">
                <div className="inline-block bg-[#FCD34D] rounded-full px-7 py-3 mb-4">
                  <span className="text-sm font-bold text-content">
                    🙌 {paymentConfirmation.planName}
                  </span>
                </div>
                <h2 className="text-xl font-title font-bold text-content mb-2">
                  {paymentConfirmation.paymentType === "quantity_update"
                    ? "Détail de votre mise à jour"
                    : "Détail de votre abonnement"}
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="font-content text-base text-content">
                    Plan
                  </span>
                  <span className="font-content text-base font-bold text-content">
                    {paymentConfirmation.planName} –{" "}
                    {formatBillingPeriod(paymentConfirmation.billingPeriod)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="font-content text-base text-content">
                    {paymentConfirmation.paymentType === "quantity_update"
                      ? "Montant payé pour la mise à jour"
                      : "Montant payé"}
                  </span>
                  <span className="font-content text-base font-bold text-content">
                    {paymentConfirmation.amountFormatted}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="font-content text-base text-content">
                    Moyen de paiement
                  </span>
                  <span className="font-content text-base font-bold text-content">
                    {formatPaymentMethod(paymentConfirmation.paymentMethod)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-content text-base text-content">
                    Prochain paiement
                  </span>
                  <span className="font-content text-base font-bold text-content">
                    {formatDate(paymentConfirmation.nextPaymentDate)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right card - Actions */}
            <div className="bg-white rounded-lg p-8">
              <h2 className="text-xl font-title font-bold text-content mb-6">
                Ce que vous pouvez faire maintenant
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="font-content text-base text-content">
                    Accéder à toutes les fonctionnalités de votre plan
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="font-content text-base text-content">
                    Gérer vos classes et matières
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="font-content text-base text-content">
                    Télécharger votre facture à tout moment
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleGoToDashboard}
                  className="w-full bg-[#FCD34D] hover:bg-[#FDE047] text-content font-bold py-3 px-6 rounded-lg text-center transition-all cursor-pointer"
                >
                  Accéder à mon dashboard
                </button>

                <button
                  onClick={handleDownloadInvoice}
                  disabled={
                    !paymentConfirmation.invoicePdfUrl &&
                    !paymentConfirmation.hostedInvoiceUrl
                  }
                  className={`w-full bg-white border-2 border-gray-300 hover:border-gray-400 text-content font-bold py-3 px-6 rounded-lg text-center transition-all flex items-center justify-center gap-2 ${
                    !paymentConfirmation.invoicePdfUrl &&
                    !paymentConfirmation.hostedInvoiceUrl
                      ? "opacity-50 cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  <Download className="w-5 h-5" />
                  Télécharger ma facture
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="font-content text-sm text-content">
              Besoin d'aide ?{" "}
              <a
                href="mailto:support@izzzi.app"
                className="text-content underline hover:text-gray-700"
              >
                support@izzzi.app
              </a>
            </p>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
