import { useMemo } from "react";
import { useSubscriptionFeatures } from "./useSubscriptionFeatures";
import { useActiveSubscription } from "./useActiveSubscription";
import { SubscriptionAlert, SubscriptionAlertType } from "@/types/subscription";

export function useSubscriptionAlerts(): SubscriptionAlert | null {
  const { data: activeSubscription } = useActiveSubscription();
  const features = useSubscriptionFeatures();

  return useMemo(() => {
    if (!activeSubscription) return null;

    const planId = activeSubscription.planId;

    // Plan Izzzi - Alerte période d'essai
    if (planId === "izzzi") {
      // Essai se termine bientôt (7 jours ou moins)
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

      // Essai terminé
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

    // Plan Super Izzzi - Alerte limite de classes
    if (planId === "super-izzzi" && features.maxClasses !== null) {
      // TODO: Récupérer le nombre de classes actives depuis l'API
      // const activeClassesCount = useActiveClassesCount();
      // const remainingClasses = features.maxClasses - activeClassesCount;
      // Pour l'instant, on ne peut pas vérifier sans l'API
      // Cette logique sera implémentée quand l'API sera disponible
      //
      // if (remainingClasses <= 2 && remainingClasses > 0) {
      //   return {
      //     type: 'class-limit-approaching',
      //     variant: 'warning',
      //     message: `Vous approchez de la limite de classes (${remainingClasses} restante${remainingClasses > 1 ? 's' : ''}).`,
      //     actionLabel: 'Augmenter le nombre de classes',
      //     actionHref: '/subscription',
      //   };
      // }
      //
      // if (remainingClasses === 0) {
      //   return {
      //     type: 'class-limit-reached',
      //     variant: 'warning',
      //     message: 'Vous avez atteint la limite de classes autorisées.',
      //     actionLabel: 'Augmenter le nombre de classes',
      //     actionHref: '/subscription',
      //   };
      // }
    }

    return null;
  }, [activeSubscription, features]);
}
