import { httpClientPrivate } from '@/lib/axios/clients';
import { UserSubscription, SubscriptionPlan } from '@/types/subscription';
import { fetchActiveSubscription, fetchSubscriptionPlans } from '@/data/organizationData';

// Flag pour basculer entre mock et API réelle
const USE_MOCK_DATA = true; // TODO: Passer à false quand le backend sera prêt

export const SubscriptionService = {
  /**
   * Récupère l'abonnement actif d'une organisation
   * Retourne null si aucun abonnement n'est actif
   */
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

  /**
   * Récupère tous les plans d'abonnement disponibles
   */
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    if (USE_MOCK_DATA) {
      return fetchSubscriptionPlans();
    }
    const response = await httpClientPrivate.get('/subscriptions/plans');
    return response.data;
  },

  /**
   * Récupère un plan d'abonnement par son ID
   */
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
};

