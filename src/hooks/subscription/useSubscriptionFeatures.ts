import { useMemo } from "react";
import { useActiveSubscription } from "./useActiveSubscription";
import { SubscriptionFeatures } from "@/types/subscription";

export function useSubscriptionFeatures(): SubscriptionFeatures {
  const { data: activeSubscription } = useActiveSubscription();

  return useMemo(() => {
    if (!activeSubscription) {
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

    const planName =
      activeSubscription.plan?.name ||
      (activeSubscription.planId === "izzzi" ||
      activeSubscription.planId === "super-izzzi"
        ? activeSubscription.planId === "izzzi"
          ? "izzzi"
          : "super-izzzi"
        : null);
    const isTrial = activeSubscription.status === "trial";
    const trialEndDate = activeSubscription.trialEndDate;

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

    if (planName === "izzzi") {
      let maxClasses: number | null = null;

      if (activeSubscription.usage?.classesRemaining !== undefined) {
        maxClasses = activeSubscription.usage.classesRemaining;
      } else {
        maxClasses = isTrialActive ? null : 0;
      }

      return {
        maxVisibleResponsesPerSubject: isTrialActive ? null : 5,
        maxClasses,
        canSeeAllResponses: isTrialActive,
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

    if (planName === "super-izzzi") {
      return {
        maxVisibleResponsesPerSubject: null,
        maxClasses: activeSubscription.numberOfClasses,
        canSeeAllResponses: true,
        canLiftAnonymity: true,
        canAutoSendForms: true,
        canCustomBranding: true,
        canRemoveLogo: true,
        canAutoRespondToAlerts: true,
        isTrialActive: false,
        trialEndDate: null,
        daysRemainingInTrial: null,
      };
    }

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
