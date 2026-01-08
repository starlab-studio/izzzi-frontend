import { httpClientPrivate, httpClientPublic } from "@/lib/axios/clients";
import {
  UserSubscription,
  SubscriptionPlan,
  PricingPlan,
  PricingTier,
  BillingPeriod,
} from "@/types/subscription";
import ApiRoutes from "@/constants/routes";

export const SubscriptionService = {
  async getActiveSubscription(
    organizationId: string
  ): Promise<UserSubscription | null> {
    try {
      const response = await httpClientPrivate.get(
        `/subscriptions/active?organizationId=${organizationId}`
      );
      const data = response.data?.data || response.data || null;
      if (!data) return null;

      return {
        id: data.subscription.id,
        userId: data.subscription.userId,
        organizationId: data.subscription.organizationId || null,
        planId: data.plan?.id || "",
        billingPeriod: data.subscription.billingPeriod || "monthly",
        numberOfClasses: data.subscription.quantity || 0,
        status: data.subscription.status,
        trialStartDate: null,
        trialEndDate: data.subscription.trialEnd
          ? new Date(data.subscription.trialEnd).toISOString()
          : null,
        currentPeriodStart: new Date(
          data.subscription.currentPeriodStart
        ).toISOString(),
        currentPeriodEnd: new Date(
          data.subscription.currentPeriodEnd
        ).toISOString(),
        cancelledAt: null,
        amountCents: 0,
        currency: "EUR",
        nextBillingDate: null,
        stripeSubscriptionId: null,
        stripeCustomerId: null,
        createdAt: new Date(data.subscription.createdAt).toISOString(),
        updatedAt: new Date(data.subscription.createdAt).toISOString(),
        plan: data.plan
          ? {
              id: data.plan.id,
              name: data.plan.name,
              displayPrice: data.plan.displayPrice,
              priceSubtext: "",
              basePriceCents: 0,
              trialPeriodDays: 0,
              isFree: data.plan.isFree || false,
              variant: data.plan.variant,
              isActive: true,
              displayOrder: 0,
              createdAt: "",
              updatedAt: "",
            }
          : undefined,
        usage: data.usage
          ? {
              classesUsed: data.usage.classesUsed,
              classesRemaining: data.usage.classesRemaining,
            }
          : undefined,
      } as UserSubscription;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const response = await httpClientPrivate.get("/subscriptions/plans");
    return response.data;
  },

  async getSubscriptionPlan(planId: string): Promise<SubscriptionPlan> {
    const response = await httpClientPrivate.get(
      `/subscriptions/plans/${planId}`
    );
    return response.data;
  },

  async getPricingPlans(): Promise<PricingPlan[]> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.PRICING_PLANS);
      return response.data?.data || response.data || [];
    } catch (error: any) {
      console.error("Error fetching pricing plans:", error);
      throw error;
    }
  },

  async getPricingTiers(
    planId: string,
    billingPeriod: BillingPeriod
  ): Promise<PricingTier[]> {
    try {
      const response = await httpClientPublic.get(
        `${ApiRoutes.PRICING_TIERS(planId)}?billingPeriod=${billingPeriod}`
      );
      return response.data?.data || response.data || [];
    } catch (error: any) {
      console.error("Error fetching pricing tiers:", error);
      throw error;
    }
  },

  async getCurrentSubscription(
    organizationId: string
  ): Promise<UserSubscription | null> {
    try {
      const response = await httpClientPrivate.get(
        ApiRoutes.SUBSCRIPTION_CURRENT(organizationId)
      );
      const data = response.data?.data || response.data || null;
      if (!data) return null;

      return {
        id: data.subscription.id,
        userId: data.subscription.userId,
        organizationId: data.subscription.organizationId || null,
        planId: data.plan?.id || "",
        billingPeriod: data.subscription.billingPeriod || "monthly",
        numberOfClasses: data.subscription.quantity || 0,
        status: data.subscription.status,
        trialStartDate: null,
        trialEndDate: data.subscription.trialEnd
          ? new Date(data.subscription.trialEnd).toISOString()
          : null,
        currentPeriodStart: new Date(
          data.subscription.currentPeriodStart
        ).toISOString(),
        currentPeriodEnd: new Date(
          data.subscription.currentPeriodEnd
        ).toISOString(),
        cancelledAt: null,
        amountCents: 0,
        currency: "EUR",
        nextBillingDate: null,
        stripeSubscriptionId: null,
        stripeCustomerId: null,
        createdAt: new Date(data.subscription.createdAt).toISOString(),
        updatedAt: new Date(data.subscription.createdAt).toISOString(),
        plan: data.plan
          ? {
              id: data.plan.id,
              name: data.plan.name,
              displayPrice: data.plan.displayPrice,
              priceSubtext: "",
              basePriceCents: 0,
              trialPeriodDays: 0,
              isFree: false,
              variant: data.plan.variant,
              isActive: true,
              displayOrder: 0,
              createdAt: "",
              updatedAt: "",
            }
          : undefined,
      } as UserSubscription;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  async calculatePrice(params: {
    planId: string;
    classCount: number;
    billingPeriod: BillingPeriod;
  }): Promise<{
    planId: string;
    planName: string;
    classCount: number;
    pricePerClassCents: number;
    totalPriceCents: number;
    totalPriceFormatted: string;
    pricePerClassFormatted: string;
    billingPeriod: "monthly" | "annual";
    tier: {
      minClasses: number;
      maxClasses: number;
    };
  }> {
    try {
      const response = await httpClientPrivate.get(
        ApiRoutes.SUBSCRIPTION_CALCULATE_PRICE,
        {
          params: {
            planId: params.planId,
            classCount: params.classCount,
            billingPeriod: params.billingPeriod,
          },
        }
      );
      return response.data?.data || response.data;
    } catch (error: any) {
      console.error("Error calculating price:", error);
      throw error;
    }
  },

  async createSubscription(
    organizationId: string,
    data: {
      planId: string;
      quantity: number;
      billingPeriod: BillingPeriod;
    }
  ): Promise<{
    subscription: {
      id: string;
      planId: string;
      planName: string;
      status: string;
      quantity: number;
      totalPriceCents: number;
      currentPeriodStart: string;
      currentPeriodEnd: string;
      trialEnd: string | null;
    };
    requiresPayment: boolean;
    stripeClientSecret?: string;
    stripeCheckoutUrl?: string;
  }> {
    const response = await httpClientPrivate.post(
      ApiRoutes.SUBSCRIPTION_CREATE(organizationId),
      data
    );
    return response.data?.data || response.data;
  },

  async updateQuantity(
    organizationId: string,
    subscriptionId: string,
    quantity: number
  ): Promise<{
    subscription: {
      id: string;
      planId: string;
      planName: string;
      status: string;
      quantity: number;
      currentPeriodStart: string;
      currentPeriodEnd: string;
    };
    previousQuantity: number;
    newQuantity: number;
    previousPriceCents: number;
    newPriceCents: number;
    priceDifferenceCents: number;
    isUpgrade: boolean;
    effectiveDate: string;
    prorationApplied: boolean;
    requiresPayment: boolean;
    amountDueCents?: number;
    stripeClientSecret?: string;
    billingPeriod: "monthly" | "annual";
  }> {
    const response = await httpClientPrivate.patch(
      ApiRoutes.SUBSCRIPTION_UPDATE_QUANTITY(organizationId, subscriptionId),
      { quantity }
    );
    return response.data?.data || response.data;
  },

  async cancelSubscription(
    organizationId: string,
    subscriptionId: string,
    data: {
      immediate?: boolean;
      reason?: string;
    }
  ): Promise<UserSubscription> {
    const response = await httpClientPrivate.post(
      ApiRoutes.SUBSCRIPTION_CANCEL(organizationId, subscriptionId),
      data
    );
    return response.data?.data || response.data;
  },

  async getPaymentConfirmation(organizationId: string): Promise<{
    planName: string;
    billingPeriod: "monthly" | "annual";
    amountPaid: number;
    amountFormatted: string;
    paymentType: "subscription" | "quantity_update";
    paymentMethod: {
      last4: string;
      brand: string;
    };
    nextPaymentDate: string;
    invoicePdfUrl: string | null;
    hostedInvoiceUrl: string | null;
  }> {
    const response = await httpClientPrivate.get(
      `/subscription/${organizationId}/payment-confirmation`
    );
    return response.data?.data || response.data;
  },

  async getBillingPortalLink(organizationId: string): Promise<{
    url: string;
  }> {
    const response = await httpClientPrivate.get(
      `/subscription/${organizationId}/billing-portal`
    );
    return response.data?.data || response.data;
  },

  async checkBillingAccess(organizationId: string): Promise<{
    hasAccess: boolean;
  }> {
    const response = await httpClientPrivate.get(
      `/subscription/${organizationId}/billing-access`
    );
    return response.data?.data || response.data;
  },
};
