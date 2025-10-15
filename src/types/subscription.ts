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

