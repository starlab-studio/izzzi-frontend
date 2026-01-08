import { SubscriptionFeatures } from "@/types/subscription";

export function getTrialInfo(features: SubscriptionFeatures): string {
  if (!features.isTrialActive && !features.trialEndDate) {
    if (features.maxVisibleResponsesPerSubject === null) {
      return "Retours visibles illimités";
    } else {
      return `Retours visibles limités à ${features.maxVisibleResponsesPerSubject} par matière (anonymes sur le plan gratuit)`;
    }
  }

  if (features.trialEndDate) {
    const endDate = new Date(features.trialEndDate);
    const formattedDate = endDate.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (features.isTrialActive) {
      return `En essai jusqu'au ${formattedDate}. Retours visibles (anonymes sur le plan gratuit)`;
    } else {
      return `Essai terminé le ${formattedDate}. Retours visibles limités à ${
        features.maxVisibleResponsesPerSubject || 5
      } par matière`;
    }
  }

  return "Retours visibles (anonymes sur le plan gratuit)";
}
