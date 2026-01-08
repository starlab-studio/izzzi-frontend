import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type AuthState = {
  signUpEmail: string;
  setSignUpEmail: (value: string | null) => void;
  fromSuccessRegister: boolean;
  setFromSuccessRegister: (value: boolean) => void;
  fromForgotPassword: boolean;
  setFromForgotPassword: (value: boolean) => void;
  invitationToken: string | null;
  setInvitationToken: (token: string | null) => void;
  invitationEmail: string | null;
  setInvitationEmail: (email: string | null) => void;
};

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      signUpEmail: "",
      setSignUpEmail: (value: string | null) =>
        set({
          signUpEmail: value || "",
        }),

      fromSuccessRegister: false,
      setFromSuccessRegister: (value: boolean) =>
        set({
          fromSuccessRegister: value,
        }),

      fromForgotPassword: false,
      setFromForgotPassword: (value: boolean) =>
        set({
          fromForgotPassword: value,
        }),

      invitationToken: null,
      setInvitationToken: (token: string | null) =>
        set({
          invitationToken: token,
        }),

      invitationEmail: null,
      setInvitationEmail: (email: string | null) =>
        set({
          invitationEmail: email,
        }),
    }),
    { name: "auth-store" }
  )
);
