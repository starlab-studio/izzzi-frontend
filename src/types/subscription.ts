export interface PricingFeature {
  text: string;
  subtext?: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  badge: string;
  price: string;
  priceSubtext: string;
  ctaText: string;
  features: PricingFeature[];
  additionalSection?: {
    title: string;
    features: PricingFeature[];
  };
  detailsButtonText: string;
  variant: "default" | "premium";
}

export interface PricingTier {
  minClasses: number;
  maxClasses: number;
  pricePerClass: number;
}

export type BillingPeriod = "annual" | "monthly";

export interface SubscriptionRequest {
  planId: string;
  numberOfClasses?: number;
  billingPeriod: BillingPeriod;
}

export interface SubscriptionResponse {
  success: boolean;
  subscriptionId?: string;
  message?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  displayPrice: string;
  priceSubtext: string;
  basePriceCents: number;
  trialPeriodDays: number;
  isFree: boolean;
  variant: 'default' | 'premium';
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}
export interface UserSubscription {
  id: number;
  userId: number;
  organizationId: number | null; // null pour abonnement personnel
  planId: string; // 'izzzi' | 'super-izzzi'
  billingPeriod: 'monthly' | 'annual';
  numberOfClasses: number; // Nombre de classes autorisées
  status: 'trial' | 'active' | 'cancelled';
  trialStartDate: string | null;
  trialEndDate: string | null;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelledAt: string | null;
  amountCents: number;
  currency: string; // 'EUR'
  nextBillingDate: string | null;
  stripeSubscriptionId: string | null;
  stripeCustomerId: string | null;
  createdAt: string;
  updatedAt: string;
  
  // Relation avec le plan (peut être chargé séparément)
  plan?: SubscriptionPlan;
}

export interface SubscriptionFeatures {
  // Limites numériques
  maxVisibleResponsesPerSubject: number | null; // null = illimité
  maxClasses: number | null; // null = illimité
  
  canSeeAllResponses: boolean;
  canLiftAnonymity: boolean;
  canAutoSendForms: boolean;
  canCustomBranding: boolean;
  canRemoveLogo: boolean;
  canAutoRespondToAlerts: boolean;
  
  isTrialActive: boolean;
  trialEndDate: string | null;
  daysRemainingInTrial: number | null;
}


export type SubscriptionAlertType = 
  | 'trial-ending-soon'      // Essai se termine dans 7 jours
  | 'trial-ended'            // Essai terminé (plan Izzzi gratuit)
  | 'class-limit-approaching' // Approche de la limite de classes
  | 'class-limit-reached'    // Limite de classes atteinte
  | null;

export interface SubscriptionAlert {
  type: SubscriptionAlertType;
  variant: 'trial-active' | 'trial-ended' | 'warning';
  message: string | React.ReactNode;
  actionLabel: string;
  actionHref: string;
}
