import { create, persist, devtools } from "@/store/zustand.client";

export type AuthState = {
  fromSuccessRegister: boolean;
  setFromSuccessRegister: (value: boolean) => void;
  fromForgotPassword: boolean;
  setFromForgotPassword: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  devtools((set) => ({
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
