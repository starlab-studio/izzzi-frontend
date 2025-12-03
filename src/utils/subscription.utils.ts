import { SubscriptionFeatures } from '@/types/subscription';


export function getTrialInfo(features: SubscriptionFeatures): string {
  if (!features.isTrialActive && !features.trialEndDate) {
    // Pas d'essai actif
    if (features.maxVisibleResponsesPerSubject === null) {
      // Plan Super Izzzi - illimité
      return "Retours visibles illimités";
    } else {
      // Plan Izzzi après l'essai - limité
      return `Retours visibles limités à ${features.maxVisibleResponsesPerSubject} par matière (anonymes sur le plan gratuit)`;
    }
  }

  // Essai actif
  if (features.trialEndDate) {
    const endDate = new Date(features.trialEndDate);
    const formattedDate = endDate.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    if (features.isTrialActive) {
      return `En essai jusqu'au ${formattedDate}. Retours visibles (anonymes sur le plan gratuit)`;
    } else {
      // Essai terminé mais on affiche quand même la date
      return `Essai terminé le ${formattedDate}. Retours visibles limités à ${features.maxVisibleResponsesPerSubject || 5} par matière`;
    }
  }

  return "Retours visibles (anonymes sur le plan gratuit)";
}

