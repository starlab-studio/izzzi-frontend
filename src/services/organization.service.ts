import { httpClientPrivate } from '@/lib/axios/clients';
import { OrganizationMembership, Organization } from '@/types/organization';
import { fetchUserOrganizations } from '@/data/organizationData';

// Flag pour basculer entre mock et API réelle
const USE_MOCK_DATA = true; // TODO: Passer à false quand le backend sera prêt

export const OrganizationService = {
  /**
   * Récupère toutes les organisations auxquelles l'utilisateur appartient
   */
  async getUserOrganizations(): Promise<OrganizationMembership[]> {
    if (USE_MOCK_DATA) {
      return fetchUserOrganizations();
    }
    const response = await httpClientPrivate.get('/organizations/memberships');
    return response.data;
  },

  /**
   * Récupère les détails d'une organisation
   */
  async getOrganization(organizationId: number): Promise<Organization> {
    if (USE_MOCK_DATA) {
      // Pour le mock, on récupère depuis la liste des organisations
      const orgs = await fetchUserOrganizations();
      const org = orgs.find(o => o.organizationId === organizationId);
      if (!org) {
        throw new Error('Organisation non trouvée');
      }
      return org.organization;
    }
    const response = await httpClientPrivate.get(`/organizations/${organizationId}`);
    return response.data;
  },
};

