import { create, persist, devtools } from "@/store/zustand.client";

export type AuthState = {
  signUpEmail: string;
  setSignUpEmail: (value: string | null) => void;
  fromSuccessRegister: boolean;
  setFromSuccessRegister: (value: boolean) => void;
  fromForgotPassword: boolean;
  setFromForgotPassword: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  devtools((set) => ({
    setSignUpEmail: (value: string) =>
      set((state: AuthState) => ({
        signUpEmail: value,
      })),
    fromSuccessRegister: false,
    setFromSuccessRegister: (value: boolean) =>
      set((state: AuthState) => ({
        fromSuccessRegister: value,
      })),
    fromForgotPassword: false,
    setFromForgotPassword: (value: boolean) =>
      set((state: AuthState) => ({
        fromForgotPassword: value,
      })),
  }))
);
