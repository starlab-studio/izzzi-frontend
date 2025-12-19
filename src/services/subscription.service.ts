import { httpClientPrivate, httpClientPublic } from '@/lib/axios/clients';
import { UserSubscription, SubscriptionPlan, PricingPlan, PricingTier, BillingPeriod } from '@/types/subscription';
import { fetchActiveSubscription, fetchSubscriptionPlans } from '@/data/organizationData';
import ApiRoutes from '@/constants/routes';

// Flag pour basculer entre mock et API réelle
const USE_MOCK_DATA = false; // TODO: Passer à false quand le backend sera prêt

export const SubscriptionService = {

  async getActiveSubscription(organizationId: number): Promise<UserSubscription | null> {
    if (USE_MOCK_DATA) {
      return fetchActiveSubscription(organizationId);
    }
    try {
      const response = await httpClientPrivate.get(
        `/subscriptions/active?organizationId=${organizationId}`
      );
      return response.data;
    } catch (error: any) {
      // Si 404 ou pas d'abonnement, retourner null
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    if (USE_MOCK_DATA) {
      return fetchSubscriptionPlans();
    }
    const response = await httpClientPrivate.get('/subscriptions/plans');
    return response.data;
  },

  async getSubscriptionPlan(planId: string): Promise<SubscriptionPlan> {
    if (USE_MOCK_DATA) {
      const plans = await fetchSubscriptionPlans();
      const plan = plans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plan non trouvé');
      }
      return plan;
    }
    const response = await httpClientPrivate.get(`/subscriptions/plans/${planId}`);
    return response.data;
  },

  // Nouvelles méthodes pour les pricing plans
  async getPricingPlans(): Promise<PricingPlan[]> {
    try {
      const response = await httpClientPublic.get(ApiRoutes.PRICING_PLANS);
      // Le backend retourne { success: true, data: [...] }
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
      // Le backend retourne { success: true, data: [...] }
      return response.data?.data || response.data || [];
    } catch (error: any) {
      console.error('Error fetching pricing tiers:', error);
      throw error;
    }
  },
};

