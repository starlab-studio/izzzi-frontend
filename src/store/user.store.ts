import { create, persist, devtools } from "@/store/zustand.client";
import { UserProfile } from "@/types/user";

export type UserState = {
  user: UserProfile | null;
  isLoading: boolean;
  setUser: (user: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  clearUser: () => void;
};

const STORAGE_KEY = "user-storage";

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isLoading: false,
        setUser: (user: UserProfile | null) =>
          set(() => ({
            user,
          })),
        setLoading: (loading: boolean) =>
          set(() => ({
            isLoading: loading,
          })),
        clearUser: () => {
          if (typeof window !== "undefined") {
            localStorage.removeItem(STORAGE_KEY);
          }
          set(() => ({
            user: null,
          }));
        },
      }),
      {
        name: STORAGE_KEY,
        partialize: (state) => ({ user: state.user }),
      }
    )
  )
);
