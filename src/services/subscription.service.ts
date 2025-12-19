import { httpClientPrivate, httpClientPublic } from '@/lib/axios/clients';
import { UserSubscription, SubscriptionPlan, PricingPlan, PricingTier, BillingPeriod } from '@/types/subscription';
import ApiRoutes from '@/constants/routes';

export const SubscriptionService = {

  async getActiveSubscription(organizationId: string): Promise<UserSubscription | null> {
    try {
      const response = await httpClientPrivate.get(
        `/subscriptions/active?organizationId=${organizationId}`
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const response = await httpClientPrivate.get('/subscriptions/plans');
    return response.data;
  },

  async getSubscriptionPlan(planId: string): Promise<SubscriptionPlan> {
    const response = await httpClientPrivate.get(`/subscriptions/plans/${planId}`);
    return response.data;
  },

  async getPricingPlans(): Promise<PricingPlan[]> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.PRICING_PLANS);
      return response.data?.data || response.data || [];
    } catch (error: any) {
      console.error('Error fetching pricing plans:', error);
      throw error;
    }
  },

  async getPricingTiers(planId: string, billingPeriod: BillingPeriod): Promise<PricingTier[]> {
    try {
      const response = await httpClientPublic.get(
        `${ApiRoutes.PRICING_TIERS(planId)}?billingPeriod=${billingPeriod}`
      );
      return response.data?.data || response.data || [];
    } catch (error: any) {
      console.error('Error fetching pricing tiers:', error);
      throw error;
    }
  },
};

