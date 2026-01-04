import { httpClientPrivate, httpClientPublic } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import { email } from "zod";

export type IAdminSignUpData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organization: string;
};

export type ILearningManagerSignUpData = Omit<
  IAdminSignUpData,
  "organization"
> & { token: string };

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

export type InvitationValidateResponse = {
  userExists: boolean;
  invitationEmail: string;
};

export type InvitationAcceptPayload = {
  token: string;
};

export type CompleteGoogleRegistrationData = {
  pendingToken: string;
  companyName: string;
};

export type CompleteGoogleRegistrationResponse = {
  accessToken: string;
  refreshToken: string;
};

export const AuthService = {
  signup: async (data: IAdminSignUpData): Promise<AdminSignUpResponseType> => {
    const response = await httpClientPublic.post(ApiRoutes.ADMIN_SIGNUP, data);
    return response.data;
  },

  signupFromInvitation: async (
    data: ILearningManagerSignUpData
  ): Promise<void> => {
    await httpClientPublic.post(ApiRoutes.LEARNING_MANAGER_SIGNUP, data);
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
    return response.data.data;
  },

  forgotPassword: async (email: string): Promise<boolean> => {
    const response = await httpClientPublic.post(ApiRoutes.FORGOT_PASSWORD, {
      email,
    });
    return response.data.data;
  },

  resetPassword: async (data: IResetPasswordPayload): Promise<boolean> => {
    const response = await httpClientPublic.post(
      ApiRoutes.RESET_PASSWORD,
      data
    );
    return response.data.data;
  },

  validateInvitation: async (
    token: string
  ): Promise<InvitationValidateResponse> => {
    const response = await httpClientPublic.get(
      `${ApiRoutes.INVITATION_VALIDATE}?token=${token}`
    );
    return response.data.data;
  },

  acceptInvitation: async (token: string): Promise<boolean> => {
    const response = await httpClientPrivate.post(ApiRoutes.INVITATION_ACCEPT, {
      token,
    });
    return response.data.data;
  },

  sendInvitation: async (data: {
    email: string;
    role: string;
    organizationId: string;
  }): Promise<void> => {
    await httpClientPrivate.post(
      ApiRoutes.INVITATION_SEND(data.organizationId),
      {
        email: data.email,
        role: data.role,
      }
    );
  },

  logout: async (): Promise<void> => {
    await httpClientPrivate.post(ApiRoutes.LOGOUT);
  },

  initiateGoogleAuth: (): void => {
    // Redirect to BFF route which will redirect to backend
    window.location.href = "/api/auth/google/authorize";
  },

  completeGoogleRegistration: async (
    data: CompleteGoogleRegistrationData
  ): Promise<CompleteGoogleRegistrationResponse> => {
    const response = await httpClientPublic.post(
      ApiRoutes.GOOGLE_COMPLETE_REGISTRATION,
      data
    );
    return response.data.data;
  },
};
