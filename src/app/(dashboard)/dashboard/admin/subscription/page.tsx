"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft } from "lucide-react";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import {
  usePricingPlans,
  useCurrentSubscription,
  useUpdateSubscriptionQuantity,
  useCancelSubscription,
} from "@/hooks/subscription";
import { useStripeCheckout } from "@/hooks/subscription/useStripeCheckout";
import { useCalculatePrice } from "@/hooks/subscription/useCalculatePrice";
import PricingCard from "@/components/subscription/PricingCard";
import PricingSliderWithAPI from "@/components/subscription/PricingSliderWithAPI";
import PricingSwitch from "@/components/subscription/PricingSwitch";
import { Spinner } from "@/components/ui";
import { BillingPeriod } from "@/types/subscription";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage } from "@/lib/helpers/errorHandler";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function SubscriptionManagementPage() {
  const router = useRouter();
  const { isLoading: isLoadingOrganization } = useCurrentOrganization();
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("annual");
  const [numberOfClasses, setNumberOfClasses] = useState(7);

  const { data: plans = [], isLoading: isLoadingPlans } = usePricingPlans();
  const {
    data: currentSubscription,
    isLoading: isLoadingSubscription,
    refetch: refetchSubscription,
  } = useCurrentSubscription();

  const { initiateCheckout, isProcessing: isCreatingSubscription } =
    useStripeCheckout();
  const updateQuantityMutation = useUpdateSubscriptionQuantity();
  const cancelSubscriptionMutation = useCancelSubscription();
  const analytics = useAnalytics();

  const isLoading =
    isLoadingOrganization || isLoadingPlans || isLoadingSubscription;

  // Track pricing viewed
  useEffect(() => {
    if (!isLoading) {
      analytics.billing.pricingViewed();
    }
  }, [isLoading, analytics]);

  const izzziPlan = plans.find((plan) => plan.name === "izzzi");
  const superIzzziPlan = plans.find((plan) => plan.name === "super-izzzi");

  const currentPlanId = currentSubscription?.planId;
  const isIzzziPlan = currentPlanId === izzziPlan?.id;
  const isSuperIzzziPlan = currentPlanId === superIzzziPlan?.id;

  // Calculate prices for tracking
  const { data: izzziPriceData } = useCalculatePrice(
    izzziPlan?.id
      ? {
          planId: izzziPlan.id,
          classCount: 20,
          billingPeriod: billingPeriod,
        }
      : null
  );

  const { data: superIzzziPriceData } = useCalculatePrice(
    superIzzziPlan?.id && numberOfClasses > 0
      ? {
          planId: superIzzziPlan.id,
          classCount: numberOfClasses,
          billingPeriod: billingPeriod,
        }
      : null
  );

  const handleBack = () => {
    router.push("/profile/admin");
  };

  const handleIzzziCta = () => {
    if (isIzzziPlan) {
      toast("Vous êtes déjà sur le plan Izzzi");
      return;
    }

    if (!izzziPlan?.id) {
      toast.error("Plan Izzzi non trouvé");
      return;
    }

    // Track plan selected
    const monthlyPrice = izzziPriceData?.totalPriceCents
      ? izzziPriceData.totalPriceCents / 100
      : 0;
    analytics.billing.planSelected(izzziPlan.name, 20, monthlyPrice);

    initiateCheckout({
      planId: izzziPlan.id,
      quantity: 20,
      billingPeriod: billingPeriod,
    });
  };

  const handleSuperIzzziCta = () => {
    if (numberOfClasses >= 20) {
      window.location.href = "mailto:hello@izzzi.io";
      return;
    }

    if (isSuperIzzziPlan) {
      if (currentSubscription?.id) {
        updateQuantityMutation.mutate(
          {
            subscriptionId: currentSubscription.id,
            quantity: numberOfClasses,
          },
          {
            onSuccess: (data) => {
              if (!data.requiresPayment) {
                // Track class quantity changed
                if (currentSubscription) {
                  analytics.billing.classQuantityChanged(
                    currentSubscription.numberOfClasses,
                    numberOfClasses
                  );
                }
                toast.success("Nombre de classes mis à jour avec succès");
                refetchSubscription();
              }
            },
            onError: (error) => {
              toast.error(
                getErrorMessage(error, () => "") ||
                  "Erreur lors de la mise à jour du nombre de classes"
              );
            },
          }
        );
      }
    } else {
      if (!superIzzziPlan?.id) {
        toast.error("Plan Super Izzzi non trouvé");
        return;
      }

      // Track plan selected
      const monthlyPrice = superIzzziPriceData?.totalPriceCents
        ? superIzzziPriceData.totalPriceCents / 100
        : 0;
      analytics.billing.planSelected(
        superIzzziPlan.name,
        numberOfClasses,
        monthlyPrice
      );

      initiateCheckout({
        planId: superIzzziPlan.id,
        quantity: numberOfClasses,
        billingPeriod: billingPeriod,
      });
    }
  };

  const handleCancelSubscription = () => {
    if (!currentSubscription?.id) return;

    if (
      !confirm(
        "Êtes-vous sûr de vouloir annuler votre abonnement ? Cette action peut être annulée plus tard."
      )
    ) {
      return;
    }

    cancelSubscriptionMutation.mutate(
      {
        subscriptionId: currentSubscription.id,
        immediate: false,
      },
      {
        onSuccess: () => {
          // Track subscription cancelled
          if (currentSubscription?.plan?.name) {
            analytics.billing.subscriptionCancelled(
              currentSubscription.plan.name
            );
          }
          toast.success("Abonnement annulé avec succès");
          refetchSubscription();
        },
        onError: (error) => {
          toast.error(
            getErrorMessage(error, () => "") ||
              "Erreur lors de l'annulation de l'abonnement"
          );
        },
      }
    );
  };

  if (isLoading) {
    return (
      <RoleGuard allowedRoles={["admin"]}>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Spinner message="Chargement de l'abonnement..." />
        </div>
      </RoleGuard>
    );
  }

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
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

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-title text-2xl text-content text-center mb-2">
              Deux plans. Zéro friction.
            </h1>
            <p className="font-content text-base text-content text-center">
              {currentSubscription ? (
                `Plan actuel : ${
                  isIzzziPlan
                    ? "Izzzi"
                    : isSuperIzzziPlan
                    ? "Super Izzzi"
                    : "Inconnu"
                }`
              ) : (
                <span>
                  Commencez gratuitement et passez au niveau <br /> supérieur
                  quand vous êtes prêts.
                </span>
              )}
            </p>
            {/* {currentSubscription && (
              <div className="mt-4 p-4 bg-white border border-input-normal rounded-lg">
                <p className="font-content text-sm text-content">
                  <strong>Statut :</strong> {currentSubscription.status}
                </p>
                {currentSubscription.numberOfClasses > 0 && (
                  <p className="font-content text-sm text-content">
                    <strong>Nombre de classes :</strong>{" "}
                    {currentSubscription.numberOfClasses}
                  </p>
                )}
                {currentSubscription.nextBillingDate && (
                  <p className="font-content text-sm text-content">
                    <strong>Prochain paiement :</strong>{" "}
                    {new Date(
                      currentSubscription.nextBillingDate
                    ).toLocaleDateString("fr-FR")}
                  </p>
                )}
                {currentSubscription.status === "active" && (
                  <CustomButton
                    onClick={handleCancelSubscription}
                    isLoading={cancelSubscriptionMutation.isPending}
                    variant="outline"
                    className="mt-4 bg-white border border-red-500 hover:bg-red-50 text-red-500"
                  >
                    Annuler l'abonnement
                  </CustomButton>
                )}
              </div>
            )} */}
          </div>

          <div className="relative bg-background pt-8 pb-12">
            <div className="max-w-7xl mx-auto px-5 md:px-4">
              <div className="flex flex-col items-start md:items-center gap-[30px] md:gap-8 relative">
                <PricingSwitch
                  selected={billingPeriod}
                  onChange={setBillingPeriod}
                />

                <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-start mt-[17px] md:mt-8 w-full md:justify-center">
                  {izzziPlan && (
                    <PricingCard
                      {...izzziPlan}
                      badge={izzziPlan.badge}
                      onCtaClick={handleIzzziCta}
                      ctaText={
                        isIzzziPlan
                          ? "Plan actuel"
                          : isCreatingSubscription
                          ? "Création..."
                          : izzziPlan.ctaText
                      }
                      active={isIzzziPlan}
                    />
                  )}

                  {superIzzziPlan && (
                    <PricingCard
                      {...superIzzziPlan}
                      badge={
                        isSuperIzzziPlan ? "Plan actuel" : superIzzziPlan.badge
                      }
                      estimateSection={
                        <div className="flex flex-col gap-8 md:gap-10">
                          <p className="font-content text-base font-bold text-content mb-6">
                            Estimez le prix de votre abonnement
                          </p>
                          <PricingSliderWithAPI
                            planId={superIzzziPlan?.id || ""}
                            onChange={setNumberOfClasses}
                            billingPeriod={billingPeriod}
                            initialValue={
                              isSuperIzzziPlan
                                ? currentSubscription?.numberOfClasses || 7
                                : 7
                            }
                          />
                        </div>
                      }
                      ctaText={
                        numberOfClasses >= 20
                          ? "Nous contacter"
                          : isSuperIzzziPlan
                          ? updateQuantityMutation.isPending
                            ? "Mise à jour..."
                            : "Mettre à jour"
                          : isCreatingSubscription
                          ? "Création..."
                          : "Je choisis ce plan"
                      }
                      onCtaClick={handleSuperIzzziCta}
                      variant="premium"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {(updateQuantityMutation.error ||
            cancelSubscriptionMutation.error) && (
            <ErrorAlert
              title="Erreur"
              message={
                getErrorMessage(
                  updateQuantityMutation.error ||
                    cancelSubscriptionMutation.error,
                  () => ""
                ) || "Une erreur est survenue"
              }
            />
          )}
        </div>
      </div>
    </RoleGuard>
  );
}
