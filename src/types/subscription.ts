export interface PricingFeature {
  text: string;
  subtext?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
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
  variant: "default" | "premium";
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}
export interface UserSubscription {
  id: string;
  userId: string;
  organizationId: string | null;
  planId: string;
  billingPeriod: "monthly" | "annual";
  numberOfClasses: number;
  status: "trial" | "active" | "cancelled";
  trialStartDate: string | null;
  trialEndDate: string | null;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelledAt: string | null;
  amountCents: number;
  currency: string;
  nextBillingDate: string | null;
  stripeSubscriptionId: string | null;
  stripeCustomerId: string | null;
  createdAt: string;
  updatedAt: string;
  plan?: SubscriptionPlan;
  usage?: {
    classesUsed: number;
    classesRemaining: number | null;
  };
}

export interface SubscriptionFeatures {
  maxVisibleResponsesPerSubject: number | null;
  maxClasses: number | null;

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
  | "trial-ending-soon"
  | "trial-ended"
  | "class-limit-approaching"
  | "class-limit-reached"
  | "members-invitation-limit"
  | "free-plan-anonymous-responses"
  | "free-plan-ongoing"
  | null;

export interface SubscriptionAlert {
  type: SubscriptionAlertType;
  variant: "trial-active" | "trial-ended" | "warning";
  message: string | React.ReactNode;
  actionLabel: string;
  actionHref: string;
}
