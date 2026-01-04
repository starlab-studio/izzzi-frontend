"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft } from "lucide-react";
import { Spinner } from "@/components/ui";
import { StripeProvider } from "@/lib/stripe/stripe-provider";
import CheckoutForm, {
  CheckoutFormRef,
} from "@/components/subscription/CheckoutForm";
import toast from "react-hot-toast";
import { useCalculatePrice } from "@/hooks/subscription/useCalculatePrice";
import { CgvModal } from "@/components/modals/CgvModal";

export default function CheckoutPage() {
  const router = useRouter();
  const checkoutFormRef = useRef<CheckoutFormRef>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [subscriptionData, setSubscriptionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">(
    "annual"
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isCgvModalOpen, setIsCgvModalOpen] = useState(false);

  const numberOfClasses = subscriptionData?.quantity || 1;
  const planId = subscriptionData?.planId;

  const { data: monthlyPricing } = useCalculatePrice(
    planId && numberOfClasses > 0
      ? {
          planId,
          classCount: numberOfClasses,
          billingPeriod: "monthly",
        }
      : null
  );

  const { data: annualPricing } = useCalculatePrice(
    planId && numberOfClasses > 0
      ? {
          planId,
          classCount: numberOfClasses,
          billingPeriod: "annual",
        }
      : null
  );

  useEffect(() => {
    const storedClientSecret = sessionStorage.getItem("stripeClientSecret");
    const storedSubscriptionData = sessionStorage.getItem("subscriptionData");

    if (!storedClientSecret) {
      router.push("/dashboard/admin/subscription");
      return;
    }

    setClientSecret(storedClientSecret);
    if (storedSubscriptionData) {
      const data = JSON.parse(storedSubscriptionData);
      setSubscriptionData(data);
      setBillingPeriod(data.billingPeriod || "annual");
    }
    setIsLoading(false);
  }, [router]);

  const handleSuccess = () => {
    sessionStorage.removeItem("stripeClientSecret");
    sessionStorage.removeItem("subscriptionData");
    router.push("/dashboard/admin/subscription/checkout/success");
  };

  const handleError = (error: string) => {
    console.error("Payment error:", error);
  };

  const handlePayment = async () => {
    if (!acceptedTerms) {
      toast.error("Veuillez accepter les Conditions Générales de Vente");
      return;
    }

    if (!checkoutFormRef.current?.isReady) {
      toast.error("Le formulaire de paiement n'est pas prêt");
      return;
    }

    await checkoutFormRef.current.submit();
  };

  const handleBack = () => {
    router.back();
  };

  if (isLoading || !clientSecret) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <Spinner message="Chargement du formulaire de paiement..." />
      </div>
    );
  }

  const stripeOptions = {
    clientSecret,
    appearance: {
      theme: "stripe" as const,
      variables: {
        colorPrimary: "#F59E0B",
        colorBackground: "#ffffff",
        colorText: "#1F2937",
        colorDanger: "#EF4444",
        fontFamily: "system-ui, sans-serif",
        spacingUnit: "4px",
        borderRadius: "8px",
      },
    },
  };

  const isQuantityUpdate = subscriptionData?.isQuantityUpdate === true;
  const amountDueCents = subscriptionData?.totalPriceCents || 0;
  const amountDueFormatted = amountDueCents
    ? `${(amountDueCents / 100).toFixed(2).replace(".", ",")}€`
    : "0,00€";

  const extractPrice = (priceString: string | undefined): number => {
    if (!priceString) return 0;
    const match = priceString.match(/(\d+(?:[.,]\d+)?)/);
    return match ? parseFloat(match[1].replace(",", ".")) : 0;
  };

  const monthlyPricePerClass = extractPrice(
    monthlyPricing?.pricePerClassFormatted
  );
  const annualPricePerClass = extractPrice(
    annualPricing?.pricePerClassFormatted
  );

  const monthlyTotal = monthlyPricing?.totalPriceCents
    ? monthlyPricing.totalPriceCents / 100
    : extractPrice(monthlyPricing?.pricePerClassFormatted) * numberOfClasses;
  const annualTotal = annualPricing?.totalPriceCents
    ? annualPricing.totalPriceCents / 100
    : extractPrice(annualPricing?.pricePerClassFormatted) * numberOfClasses;
  const annualMonthlyEquivalent = annualTotal / 12;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8">
      <button
        onClick={handleBack}
        className="flex items-center gap-3 group w-fit"
      >
        <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-background transition-colors border border-input-normal">
          <MoveUpLeft className="w-4 h-4 text-content" />
        </div>
        <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
          Retour
        </span>
      </button>

      <div className="text-center mb-12">
        <h1 className="font-title text-3xl text-content mb-4">
          {isQuantityUpdate
            ? "Payer la différence de prix"
            : "Confirmez votre abonnement"}
        </h1>
        <p className="text-base text-content">
          {isQuantityUpdate
            ? `Mise à jour de ${subscriptionData?.previousQuantity || 0} à ${
                subscriptionData?.newQuantity || 0
              } classes`
            : "Vérifiez les détails de votre commande avant de procéder au paiement"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-8">
        <div className="bg-white rounded-lg p-8">
          {subscriptionData && (
            <div className="mb-8">
              <div className="inline-block bg-secondary-dark rounded-full px-7 py-3 mb-4">
                <span className="text-sm font-bold text-content">
                  🙌 Super Izzzi
                </span>
              </div>
              <h2 className="text-xl text-content font-title mb-2">
                Passez au plan Super Izzzi
              </h2>
              <p className="text-content">
                Changez de plan pour débloquer les retours illimités
              </p>
            </div>
          )}

          <StripeProvider options={stripeOptions}>
            <CheckoutForm
              ref={checkoutFormRef}
              clientSecret={clientSecret}
              onSuccess={handleSuccess}
              onError={handleError}
              onLoadingChange={setIsProcessing}
            />
          </StripeProvider>
        </div>

        <div className="bg-white rounded-lg p-6 h-fit">
          {!isQuantityUpdate && (
            <>
              <div className="space-y-3 mb-6">
                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    billingPeriod === "monthly"
                      ? "border-[#F59E0B] bg-[#FEF3C7]"
                      : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setBillingPeriod("monthly")}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={billingPeriod === "monthly"}
                      onChange={() => setBillingPeriod("monthly")}
                      className="w-4 h-4 text-[#F59E0B]"
                    />
                    <div className="flex-1">
                      <div className="font-bold text-sm text-content mb-1">
                        Payez mensuellement
                      </div>
                      <div className="text-sm text-content">
                        {monthlyPricePerClass}€ par mois/classe
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    billingPeriod === "annual"
                      ? "border-[#F59E0B] bg-[#FEF3C7]"
                      : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setBillingPeriod("annual")}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={billingPeriod === "annual"}
                      onChange={() => setBillingPeriod("annual")}
                      className="w-4 h-4 text-[#F59E0B]"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-sm text-content">
                          Payez annuellement
                        </span>
                        <div className="text-sm text-content">
                          {annualPricePerClass}€ par mois/classe
                        </div>
                      </div>
                      <div className="bg-[#F59E0B] text-white text-xs font-bold px-2 py-0.5 rounded">
                        -30%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 pb-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-base text-content">
                    Total
                  </span>
                  <span className="font-bold text-xl text-content">
                    {billingPeriod === "annual"
                      ? `${annualMonthlyEquivalent
                          .toFixed(2)
                          .replace(".", ",")}€/mois TTC`
                      : `${monthlyTotal
                          .toFixed(2)
                          .replace(".", ",")}€/mois TTC`}
                  </span>
                </div>
              </div>
            </>
          )}

          {isQuantityUpdate && (
            <div className="mb-6">
              <div className="border-t border-gray-200 pt-4 pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-base text-content">
                    Montant à payer
                  </span>
                  <span className="font-bold text-xl text-content">
                    {amountDueFormatted}
                  </span>
                </div>
                <p className="text-sm text-content">
                  Différence de prix pour la mise à jour de{" "}
                  {subscriptionData?.previousQuantity || 0} à{" "}
                  {subscriptionData?.newQuantity || 0} classes
                </p>
              </div>
            </div>
          )}

          <div className="mb-6">
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
              />
              <span className="text-sm text-content">
                J'accepte les{" "}
                <button
                  type="button"
                  onClick={() => setIsCgvModalOpen(true)}
                  className="underline hover:text-primary-dark transition-colors"
                >
                  Conditions Générales de Vente (CGV)
                </button>
              </span>
            </label>
          </div>

          <div className="mb-6">
            <button
              onClick={handlePayment}
              disabled={!acceptedTerms || isProcessing}
              className={`w-full bg-[#FCD34D] hover:bg-[#FDE047] text-content font-bold py-3 px-6 rounded-lg text-center transition-all ${
                !acceptedTerms || isProcessing
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              {isProcessing
                ? "Traitement en cours..."
                : isQuantityUpdate
                ? `Payer la différence (${amountDueFormatted})`
                : `Valider et payer ${
                    billingPeriod === "annual"
                      ? `${annualTotal.toFixed(2).replace(".", ",")}€/an`
                      : `${monthlyTotal.toFixed(2).replace(".", ",")}€/mois`
                  } (ou ${
                    billingPeriod === "annual"
                      ? annualMonthlyEquivalent.toFixed(2).replace(".", ",")
                      : monthlyTotal.toFixed(2).replace(".", ",")
                  }€/mois)`}
            </button>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm">🔒</span>
            <span className="text-xs text-content font-bold">
              Paiement sécurisé via Stripe
            </span>
          </div>

          <div className="text-xs space-y-2">
            <p>
              En souscrivant à ce plan, vous renoncez expressément à votre droit
              de rétractation conformément à l'article L221-28 du Code de la
              consommation.
            </p>
            <br />
            <p>
              L'abonnement sera renouvelé automatiquement chaque année/ mois,
              sauf résiliation avant la date de renouvellement.
            </p>
          </div>
        </div>
      </div>

      <CgvModal
        open={isCgvModalOpen}
        onOpenChange={setIsCgvModalOpen}
      />
    </div>
  );
}
