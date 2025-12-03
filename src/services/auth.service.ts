import { httpClientPublic } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";

export type IAdminSignUpData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organization: string;
};

export type AdminSignUpResponseType = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organization: string;
};

export const AuthService = {
  signup: async (data: IAdminSignUpData): Promise<AdminSignUpResponseType> => {
    const response = await httpClientPublic.post(ApiRoutes.ADMIN_SIGNUP, data);
    return response.data;
  },

  verifyEmail: async (token: string): Promise<boolean> => {
    const response = await httpClientPublic.post(ApiRoutes.EMAIL_VERIFICATION, {
      token,
    });
    return response.data;
  },
};
