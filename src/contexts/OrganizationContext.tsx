"use client";

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useOrganizationStore } from '@/store/organization.store';
import { OrganizationMembership } from '@/types/organization';
import { UserSubscription } from '@/types/subscription';
import { OrganizationService } from '@/services/organization.service';
import { SubscriptionService } from '@/services/subscription.service';

interface OrganizationContextType {
  currentOrganization: OrganizationMembership | null;
  organizations: OrganizationMembership[];
  activeSubscription: UserSubscription | null;
  switchOrganization: (organizationId: number) => Promise<void>;
  isLoading: boolean;
  refetch: () => void;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export function OrganizationProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const {
    organizations,
    currentOrganizationId,
    activeSubscription,
    setOrganizations,
    setCurrentOrganization,
    setActiveSubscription,
    getCurrentOrganization,
  } = useOrganizationStore();

  // Charger les organisations de l'utilisateur
  const { data: orgsData, isLoading: isLoadingOrgs, refetch: refetchOrgs } = useQuery({
    queryKey: ['user-organizations'],
    queryFn: () => OrganizationService.getUserOrganizations(),
    enabled: true, // TODO: Activer seulement quand l'utilisateur est authentifié
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Charger l'abonnement actif de l'organisation courante
  const { data: subscriptionData, isLoading: isLoadingSub } = useQuery({
    queryKey: ['active-subscription', currentOrganizationId],
    queryFn: () => SubscriptionService.getActiveSubscription(currentOrganizationId!),
    enabled: !!currentOrganizationId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  // Synchroniser les données avec le store
  useEffect(() => {
    if (orgsData) {
      setOrganizations(orgsData);
      
      // Si pas d'organisation sélectionnée, prendre la première ou celle en localStorage
      if (!currentOrganizationId && orgsData.length > 0) {
        const savedOrgId = typeof window !== 'undefined' 
          ? localStorage.getItem('currentOrganizationId')
          : null;
        
        const orgId = savedOrgId 
          ? parseInt(savedOrgId)
          : orgsData[0].organizationId;
        
        if (orgsData.some(org => org.organizationId === orgId)) {
          setCurrentOrganization(orgId);
        } else {
          setCurrentOrganization(orgsData[0].organizationId);
        }
      }
    }
  }, [orgsData, currentOrganizationId, setOrganizations, setCurrentOrganization]);

  useEffect(() => {
    if (subscriptionData !== undefined) {
      setActiveSubscription(subscriptionData);
    }
  }, [subscriptionData, setActiveSubscription]);

  const switchOrganization = async (organizationId: number) => {
    // Vérifier que l'utilisateur a accès à cette organisation
    const hasAccess = organizations.some(org => org.organizationId === organizationId);
    if (!hasAccess) {
      throw new Error('Accès non autorisé à cette organisation');
    }

    // Sauvegarder dans localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('currentOrganizationId', organizationId.toString());
    }
    
    // Changer l'organisation
    setCurrentOrganization(organizationId);
    
    // Invalider toutes les queries liées à l'ancienne organisation
    await queryClient.invalidateQueries({ queryKey: ['organization'] });
    await queryClient.invalidateQueries({ queryKey: ['classes'] });
    await queryClient.invalidateQueries({ queryKey: ['subjects'] });
    await queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    await queryClient.invalidateQueries({ queryKey: ['feedback'] });
    
    // Recharger l'abonnement
    await queryClient.refetchQueries({ queryKey: ['active-subscription', organizationId] });
  };

  const refetch = () => {
    refetchOrgs();
  };

  return (
    <OrganizationContext.Provider
      value={{
        currentOrganization: getCurrentOrganization(),
        organizations,
        activeSubscription,
        switchOrganization,
        isLoading: isLoadingOrgs || isLoadingSub,
        refetch,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganization() {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error('useOrganization must be used within OrganizationProvider');
  }
  return context;
}

