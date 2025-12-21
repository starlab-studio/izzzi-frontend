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

export type RefreshTokenResponse = {
  access_token: string;
  refresh_token: string;
};

export type IResetPasswordPayload = {
  newPassword: string;
  token: string;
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

  refreshToken: async (): Promise<RefreshTokenResponse> => {
    const response = await httpClientPrivate.post("/auth/refresh-token");
    return response.data.data;
  },

  verifyEmail: async (token: string): Promise<boolean> => {
    const response = await httpClientPublic.post(ApiRoutes.EMAIL_VERIFICATION, {
      token,
    });
    return response.data;
  },

  resendEmailVerificationLink: async (email: string): Promise<boolean> => {
    const response = await httpClientPublic.post(
      ApiRoutes.RESEND_EMAIL_VERIFICATION,
      {
        email,
      }
    );
    return response.data;
  },

  forgotPassword: async (email: string): Promise<boolean> => {
    const response = await httpClientPublic.post(ApiRoutes.FORGOT_PASSWORD, {
      email,
    });
    return response.data;
  },

  resetPassword: async (data: IResetPasswordPayload): Promise<boolean> => {
    const response = await httpClientPublic.post(
      ApiRoutes.RESET_PASSWORD,
      data
    );
    return response.data;
  },
};
