import { httpClientPrivate } from '@/lib/axios/clients';
import ApiRoutes from '@/constants/routes';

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

export type UpdateProfileRequest = {
  firstname: string;
  lastname: string;
  email: string;
};

export type UpdatePasswordRequest = {
  oldPassword: string;
  newPassword: string;
};

export type UpdateProfileResponse = {
  success: boolean;
  message?: string;
  user?: User;
};

export type UpdatePasswordResponse = {
  success: boolean;
  message?: string;
};

export type DeleteAccountResponse = {
  success: boolean;
  message?: string;
};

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
    
    const response = await httpClientPrivate.get(ApiRoutes.USER_PROFILE);
    return response.data;
  },

  /**
   * Met à jour le profil de l'utilisateur
   */
  async updateProfile(data: UpdateProfileRequest): Promise<UpdateProfileResponse> {
    if (USE_MOCK_DATA) {
      // Simuler un délai réseau
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      console.log("Mock: Update profile", data);
      return {
        success: true,
        message: "Profil mis à jour avec succès",
      };
    }
    
    const response = await httpClientPrivate.patch(
      ApiRoutes.USER_UPDATE_PROFILE,
      data
    );
    return response.data;
  },

  /**
   * Met à jour le mot de passe de l'utilisateur
   */
  async updatePassword(data: UpdatePasswordRequest): Promise<UpdatePasswordResponse> {
    if (USE_MOCK_DATA) {
      // Simuler un délai réseau
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      console.log("Mock: Update password");
      return {
        success: true,
        message: "Mot de passe mis à jour avec succès",
      };
    }
    
    const response = await httpClientPrivate.patch(
      ApiRoutes.USER_UPDATE_PASSWORD,
      data
    );
    return response.data;
  },

  /**
   * Supprime le compte de l'utilisateur
   */
  async deleteAccount(): Promise<DeleteAccountResponse> {
    if (USE_MOCK_DATA) {
      // Simuler un délai réseau
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      console.log("Mock: Delete account");
      return {
        success: true,
        message: "Compte supprimé avec succès",
      };
    }
    
    const response = await httpClientPrivate.delete(ApiRoutes.USER_DELETE_ACCOUNT);
    return response.data;
  },
};

