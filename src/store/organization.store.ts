import { create, persist, devtools } from "@/store/zustand.client";
import { OrganizationMembership, UserRole } from "@/types/organization";
import { UserSubscription } from "@/types/subscription";

export type OrganizationState = {
  // Organisations de l'utilisateur
  organizations: OrganizationMembership[];
  
  // Organisation actuellement sélectionnée
  currentOrganizationId: number | null;
  
  // Abonnement actif de l'organisation courante
  activeSubscription: UserSubscription | null;
  
  // Actions
  setOrganizations: (orgs: OrganizationMembership[]) => void;
  setCurrentOrganization: (orgId: number) => void;
  setActiveSubscription: (subscription: UserSubscription | null) => void;
  
  // Helpers
  getCurrentOrganization: () => OrganizationMembership | null;
  getCurrentRole: () => UserRole | null;
  hasMultipleOrganizations: () => boolean;
};

export const useOrganizationStore = create<OrganizationState>()(
  devtools(
    persist(
      (set, get) => ({
        organizations: [],
        currentOrganizationId: null,
        activeSubscription: null,
        
        setOrganizations: (orgs) => set({ organizations: orgs }),
        
        setCurrentOrganization: (orgId) => {
          set({ currentOrganizationId: orgId });
          // Sauvegarder dans localStorage pour persistance
          if (typeof window !== 'undefined') {
            localStorage.setItem('currentOrganizationId', orgId.toString());
          }
        },
        
        setActiveSubscription: (subscription) => 
          set({ activeSubscription: subscription }),
        
        getCurrentOrganization: () => {
          const state = get();
          if (!state.currentOrganizationId) return null;
          return state.organizations.find(
            org => org.organizationId === state.currentOrganizationId
          ) || null;
        },
        
        getCurrentRole: () => {
          const org = get().getCurrentOrganization();
          return org?.role || null;
        },
        
        hasMultipleOrganizations: () => {
          return get().organizations.length > 1;
        },
      }),
      {
        name: "organization-storage",
        partialize: (state) => ({
          currentOrganizationId: state.currentOrganizationId,
        }),
      }
    )
  )
);

