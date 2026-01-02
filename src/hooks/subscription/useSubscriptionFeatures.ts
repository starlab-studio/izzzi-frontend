import { useMemo } from "react";
import { useCurrentSubscription } from "./useCurrentSubscription";
import { SubscriptionFeatures } from "@/types/subscription";

export function useSubscriptionFeatures(): SubscriptionFeatures {
  const { data: currentSubscription } = useCurrentSubscription();

  return useMemo(() => {
    if (!currentSubscription) {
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
      currentSubscription.plan?.name ||
      (currentSubscription.planId === "izzzi" ||
      currentSubscription.planId === "super-izzzi"
        ? currentSubscription.planId === "izzzi"
          ? "izzzi"
          : "super-izzzi"
        : null);
    const isTrial = currentSubscription.status === "trial";
    const trialEndDate = currentSubscription.trialEndDate;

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

      if (currentSubscription.usage?.classesRemaining !== undefined) {
        maxClasses = currentSubscription.usage.classesRemaining;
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
        maxClasses: currentSubscription.numberOfClasses,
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
  }, [currentSubscription]);
}
