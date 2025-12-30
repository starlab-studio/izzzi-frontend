import { useMemo } from "react";
import { useSubscriptionFeatures } from "./useSubscriptionFeatures";
import { useCurrentSubscription } from "./useCurrentSubscription";
import { SubscriptionAlert, SubscriptionAlertType } from "@/types/subscription";

interface UseSubscriptionAlertsOptions {
  currentClassesCount?: number;
  context?: "classes" | "members";
}

export function useSubscriptionAlerts(
  options?: UseSubscriptionAlertsOptions
): SubscriptionAlert | null {
  const { data: currentSubscription } = useCurrentSubscription();
  const features = useSubscriptionFeatures();
  const { currentClassesCount = 0, context = "classes" } = options || {};

  return useMemo(() => {
    if (!currentSubscription || currentSubscription.status === "cancelled") {
      if (context === "members") {
        return {
          type: "members-invitation-limit",
          variant: "warning",
          message:
            "Vous devez souscrire à un abonnement pour inviter des membres.",
          actionLabel: "Voir les abonnements",
          actionHref: "/dashboard/admin/subscription",
        };
      }
      return {
        type: "class-limit-reached",
        variant: "warning",
        message:
          "Vous devez souscrire à un abonnement pour créer des classes.",
        actionLabel: "Voir les abonnements",
        actionHref: "/dashboard/admin/subscription",
      };
    }

    const planName =
      currentSubscription.plan?.name ||
      (currentSubscription.planId === "izzzi" ||
      currentSubscription.planId === "super-izzzi"
        ? currentSubscription.planId === "izzzi"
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
            actionHref: "/dashboard/admin/subscription",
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
          actionHref: "/dashboard/admin/subscription",
        };
      }
    }

    // Alerte pour limite de classes (Super Izzzi)
    if (planName === "super-izzzi" && features.maxClasses !== null) {
      const classesRemaining = features.maxClasses - currentClassesCount;

      // Limite atteinte
      if (currentClassesCount >= features.maxClasses) {
        return {
          type: "class-limit-reached",
          variant: "warning",
          message: `Vous avez atteint la limite de <strong>${features.maxClasses} classe${
            features.maxClasses > 1 ? "s" : ""
          }</strong> autorisée${
            features.maxClasses > 1 ? "s" : ""
          } par votre abonnement. Mettez à jour votre abonnement pour ajouter plus de classes.`,
          actionLabel: "Mettre à jour mon abonnement",
          actionHref: "/dashboard/admin/subscription",
        };
      }

      // Limite approchante (3 classes ou moins restantes) seulement si l'utilisateur a utilisé au moins 50% de ses classes
      const usagePercentage = features.maxClasses > 0 
        ? (currentClassesCount / features.maxClasses) * 100 
        : 0;
      
      if (classesRemaining <= 3 && classesRemaining > 0 && usagePercentage >= 50) {
        return {
          type: "class-limit-approaching",
          variant: "warning",
          message: `Il vous reste <strong>${classesRemaining} classe${
            classesRemaining > 1 ? "s" : ""
          }</strong> disponible${
            classesRemaining > 1 ? "s" : ""
          } sur votre abonnement. Mettez à jour votre abonnement pour ajouter plus de classes.`,
          actionLabel: "Mettre à jour mon abonnement",
          actionHref: "/dashboard/admin/subscription",
        };
      }
    }

    return null;
  }, [currentSubscription, features, currentClassesCount]);
}
