import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

type OrganizationState = {
  currentOrganizationId: number | null;
  setCurrentOrganization: (id: number) => void;
  clearOrganization: () => void;
};

export const useOrganizationStore = create<OrganizationState>()(
  devtools(
    persist(
      (set) => ({
        currentOrganizationId: null,

        setCurrentOrganization: (id) => set({ currentOrganizationId: id }),

        clearOrganization: () => set({ currentOrganizationId: null }),
      }),
      {
        name: "organization-store",
      }
    )
  )
);
