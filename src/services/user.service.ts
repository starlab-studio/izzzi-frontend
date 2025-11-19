import { httpClientPrivate } from '@/lib/axios/clients';

// Flag pour basculer entre mock et API réelle
const USE_MOCK_DATA = true; // TODO: Passer à false quand le backend sera prêt

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  avatarUrl?: string | null;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export const UserService = {
  /**
   * Récupère les informations de l'utilisateur connecté
   */
  async getCurrentUser(): Promise<User> {
    if (USE_MOCK_DATA) {
      // Simuler un délai réseau
      await new Promise((resolve) => setTimeout(resolve, 200));
      
      // Retourner des données mock
      return {
        id: 1,
        firstname: 'Yoann',
        lastname: 'Coualan',
        email: 'yoann.coualan@example.com',
        avatarUrl: null,
        isActive: true,
        emailVerified: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      };
    }
    
    const response = await httpClientPrivate.get('/users/me');
    return response.data;
  },
};

