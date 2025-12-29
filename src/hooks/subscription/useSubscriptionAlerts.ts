import { useMemo } from "react";
import { useSubscriptionFeatures } from "./useSubscriptionFeatures";
import { useActiveSubscription } from "./useActiveSubscription";
import { SubscriptionAlert, SubscriptionAlertType } from "@/types/subscription";

export function useSubscriptionAlerts(): SubscriptionAlert | null {
  const { data: activeSubscription } = useActiveSubscription();
  const features = useSubscriptionFeatures();

  return useMemo(() => {
    if (!activeSubscription) return null;

    const planName =
      activeSubscription.plan?.name ||
      (activeSubscription.planId === "izzzi" ||
      activeSubscription.planId === "super-izzzi"
        ? activeSubscription.planId === "izzzi"
          ? "izzzi"
          : "super-izzzi"
        : null);

    if (planName === "izzzi") {
      if (features.isTrialActive && features.daysRemainingInTrial !== null) {
        const daysRemaining = features.daysRemainingInTrial;

        if (daysRemaining <= 7 && daysRemaining > 0) {
          return {
            type: "trial-ending-soon",
            variant: "trial-active",
            message: `Votre période d'essai se termine dans <strong>${daysRemaining} jour${
              daysRemaining > 1 ? "s" : ""
            }</strong>. Passez au plan Super Izzzi pour continuer à voir tous vos retours.`,
            actionLabel: "Passer au plan Super Izzzi",
            actionHref: "/subscription",
          };
        }
      }

      if (!features.isTrialActive && features.trialEndDate) {
        return {
          type: "trial-ended",
          variant: "trial-ended",
          message:
            "Votre période d'essai est terminée. Vous pouvez maintenant voir uniquement <strong>5 retours par matière</strong>. Les autres retours sont enregistrés mais masqués.",
          actionLabel: "Passer au plan Super Izzzi",
          actionHref: "/subscription",
        };
      }
    }

    if (planName === "super-izzzi" && features.maxClasses !== null) {
      // TODO: Implémenter la vérification de la limite de classes quand l'API sera disponible
    }

    return null;
  }, [activeSubscription, features]);
}
