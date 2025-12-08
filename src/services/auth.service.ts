import axios from "axios";

import { httpClientPrivate, httpClientPublic } from "@/lib/axios/clients";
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

export type ISignInCreadentials = {
  email: string;
  password: string;
};

export type SignInResponseType = {
  access_token: string;
  refresh_token: string;
};

export const AuthService = {
  signup: async (data: IAdminSignUpData): Promise<AdminSignUpResponseType> => {
    const response = await httpClientPublic.post(ApiRoutes.ADMIN_SIGNUP, data);
    return response.data;
  },

  signin: async (
    credentials: ISignInCreadentials
  ): Promise<SignInResponseType> => {
    const response = await httpClientPrivate.post("/auth/signin", credentials);
    return response.data;
  },

  verifyEmail: async (token: string): Promise<boolean> => {
    const response = await httpClientPublic.post(ApiRoutes.EMAIL_VERIFICATION, {
      token,
    });
    return response.data;
  },
};
