import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

type OrganizationState = {
  currentOrganizationId: string | null;
  setCurrentOrganization: (id: string) => void;
  clearOrganization: () => void;
};

export const useOrganizationStore = create<OrganizationState>()(
  devtools(
    persist(
      (set) => ({
        currentOrganizationId: null,

        setCurrentOrganization: (id) => set({ currentOrganizationId: id }),

        clearOrganization: () => {
          if (typeof window !== "undefined") {
            localStorage.removeItem("organization-store");
          }
          set({ currentOrganizationId: null });
        },
      }),
      {
        name: "organization-store",
      }
    )
  )
);
