import { useMemo } from "react";
import { useActiveSubscription } from "./useActiveSubscription";
import { SubscriptionFeatures } from "@/types/subscription";

export function useSubscriptionFeatures(): SubscriptionFeatures {
  const { data: activeSubscription } = useActiveSubscription();

  return useMemo(() => {
    if (!activeSubscription) {
      // Pas d'abonnement = pas de fonctionnalités
      return {
        maxVisibleResponsesPerSubject: null,
        maxClasses: null,
        canSeeAllResponses: false,
        canLiftAnonymity: false,
        canAutoSendForms: false,
        canCustomBranding: false,
        canRemoveLogo: false,
        canAutoRespondToAlerts: false,
        isTrialActive: false,
        trialEndDate: null,
        daysRemainingInTrial: null,
      };
    }

    const planId = activeSubscription.planId;
    const isTrial = activeSubscription.status === "trial";
    const trialEndDate = activeSubscription.trialEndDate;

    // Calculer les jours restants dans l'essai
    let daysRemainingInTrial: number | null = null;
    if (isTrial && trialEndDate) {
      const endDate = new Date(trialEndDate);
      const now = new Date();
      const diffTime = endDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      daysRemainingInTrial = diffDays > 0 ? diffDays : 0;
    }

    const isTrialActive =
      isTrial && daysRemainingInTrial !== null && daysRemainingInTrial > 0;

    // Plan Izzzi (gratuit)
    if (planId === "izzzi") {
      return {
        maxVisibleResponsesPerSubject: isTrialActive ? null : 5, // Illimité pendant l'essai, 5 après
        maxClasses: null, // Illimité
        canSeeAllResponses: isTrialActive, // Pendant l'essai uniquement
        canLiftAnonymity: false,
        canAutoSendForms: false,
        canCustomBranding: false,
        canRemoveLogo: false,
        canAutoRespondToAlerts: false,
        isTrialActive,
        trialEndDate,
        daysRemainingInTrial,
      };
    }

    // Plan Super Izzzi (payant)
    if (planId === "super-izzzi") {
      return {
        maxVisibleResponsesPerSubject: null, // Illimité
        maxClasses: activeSubscription.numberOfClasses, // Selon l'abonnement
        canSeeAllResponses: true,
        canLiftAnonymity: true, // Bientôt disponible
        canAutoSendForms: true, // Bientôt disponible
        canCustomBranding: true, // Bientôt disponible
        canRemoveLogo: true, // Bientôt disponible
        canAutoRespondToAlerts: true,
        isTrialActive: false, // Pas d'essai pour Super Izzzi
        trialEndDate: null,
        daysRemainingInTrial: null,
      };
    }

    // Par défaut (ne devrait pas arriver)
    return {
      maxVisibleResponsesPerSubject: null,
      maxClasses: null,
      canSeeAllResponses: false,
      canLiftAnonymity: false,
      canAutoSendForms: false,
      canCustomBranding: false,
      canRemoveLogo: false,
      canAutoRespondToAlerts: false,
      isTrialActive: false,
      trialEndDate: null,
      daysRemainingInTrial: null,
    };
  }, [activeSubscription]);
}
