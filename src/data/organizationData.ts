import { OrganizationMembership } from '@/types/organization';
import { UserSubscription, SubscriptionPlan } from '@/types/subscription';

/**
 * Données mock pour les organisations
 * À remplacer par les vraies données API quand le backend sera prêt
 */

// Plans d'abonnement mock
export const mockSubscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'izzzi',
    name: 'Izzzi',
    displayPrice: '0€',
    priceSubtext: '/ mois',
    basePriceCents: 0,
    trialPeriodDays: 120, // 4 mois
    isFree: true,
    variant: 'default',
    isActive: true,
    displayOrder: 1,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'super-izzzi',
    name: 'Super Izzzi',
    displayPrice: '19€',
    priceSubtext: 'par classe',
    basePriceCents: 1900,
    trialPeriodDays: 0,
    isFree: false,
    variant: 'premium',
    isActive: true,
    displayOrder: 2,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

// Calculer la date de fin d'essai (120 jours à partir de maintenant)
const getTrialEndDate = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

const getTrialStartDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

// Abonnements mock pour différentes organisations
export const mockSubscriptions: Record<number, UserSubscription> = {
  // Organisation 1 : Plan Izzzi en période d'essai (30 jours restants)
  1: {
    id: 1,
    userId: 1,
    organizationId: 1,
    planId: 'izzzi',
    billingPeriod: 'monthly',
    numberOfClasses: 0, // Illimité pour Izzzi
    status: 'trial',
    trialStartDate: getTrialStartDate(90), // Il y a 90 jours
    trialEndDate: getTrialEndDate(30), // Dans 30 jours
    currentPeriodStart: getTrialStartDate(90),
    currentPeriodEnd: getTrialEndDate(30),
    cancelledAt: null,
    amountCents: 0,
    currency: 'EUR',
    nextBillingDate: null,
    stripeSubscriptionId: null,
    stripeCustomerId: null,
    createdAt: getTrialStartDate(90),
    updatedAt: new Date().toISOString(),
    plan: mockSubscriptionPlans[0],
  },
  // Organisation 2 : Plan Izzzi essai terminé (gratuit)
  2: {
    id: 2,
    userId: 1,
    organizationId: 2,
    planId: 'izzzi',
    billingPeriod: 'monthly',
    numberOfClasses: 0,
    status: 'active',
    trialStartDate: getTrialStartDate(150), // Il y a 150 jours
    trialEndDate: getTrialStartDate(30), // Il y a 30 jours (terminé)
    currentPeriodStart: getTrialStartDate(30),
    currentPeriodEnd: getTrialEndDate(365), // Dans 1 an
    cancelledAt: null,
    amountCents: 0,
    currency: 'EUR',
    nextBillingDate: null,
    stripeSubscriptionId: null,
    stripeCustomerId: null,
    createdAt: getTrialStartDate(150),
    updatedAt: new Date().toISOString(),
    plan: mockSubscriptionPlans[0],
  },
  // Organisation 3 : Plan Super Izzzi avec 10 classes
  3: {
    id: 3,
    userId: 1,
    organizationId: 3,
    planId: 'super-izzzi',
    billingPeriod: 'annual',
    numberOfClasses: 10,
    status: 'active',
    trialStartDate: null,
    trialEndDate: null,
    currentPeriodStart: getTrialStartDate(60),
    currentPeriodEnd: getTrialEndDate(305), // Dans ~10 mois
    cancelledAt: null,
    amountCents: 17000, // 17€ par classe x 10 classes
    currency: 'EUR',
    nextBillingDate: getTrialEndDate(305),
    stripeSubscriptionId: 'sub_mock_123',
    stripeCustomerId: 'cus_mock_123',
    createdAt: getTrialStartDate(60),
    updatedAt: new Date().toISOString(),
    plan: mockSubscriptionPlans[1],
  },
  // Organisation 4 : Plan Super Izzzi avec 5 classes (essai se termine bientôt)
  4: {
    id: 4,
    userId: 1,
    organizationId: 4,
    planId: 'izzzi',
    billingPeriod: 'monthly',
    numberOfClasses: 0,
    status: 'trial',
    trialStartDate: getTrialStartDate(113), // Il y a 113 jours
    trialEndDate: getTrialEndDate(7), // Dans 7 jours
    currentPeriodStart: getTrialStartDate(113),
    currentPeriodEnd: getTrialEndDate(7),
    cancelledAt: null,
    amountCents: 0,
    currency: 'EUR',
    nextBillingDate: null,
    stripeSubscriptionId: null,
    stripeCustomerId: null,
    createdAt: getTrialStartDate(113),
    updatedAt: new Date().toISOString(),
    plan: mockSubscriptionPlans[0],
  },
};

// Organisations mock
export const mockOrganizations: OrganizationMembership[] = [
  {
    organizationId: 1,
    userId: 1,
    role: 'admin',
    permissions: null,
    invitedByUserId: null,
    joinedAt: '2024-01-01T00:00:00Z',
    isActive: true,
    organization: {
      id: 1,
      name: 'École Primaire Victor Hugo',
      slug: 'ecole-primaire-victor-hugo',
      siren: '123456789',
      siret: '12345678900012',
      tvaNumber: 'FR12345678901',
      address: '123 Rue de la République, 75001 Paris',
      phone: '+33123456789',
      isActive: true,
      ownerId: 1,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
  },
  {
    organizationId: 2,
    userId: 1,
    role: 'admin',
    permissions: null,
    invitedByUserId: null,
    joinedAt: '2024-02-01T00:00:00Z',
    isActive: true,
    organization: {
      id: 2,
      name: 'Collège Jean Jaurès',
      slug: 'college-jean-jaures',
      siren: '987654321',
      siret: '98765432100098',
      tvaNumber: 'FR98765432109',
      address: '456 Avenue des Champs, 69000 Lyon',
      phone: '+33987654321',
      isActive: true,
      ownerId: 1,
      createdAt: '2024-02-01T00:00:00Z',
      updatedAt: '2024-02-01T00:00:00Z',
    },
  },
  {
    organizationId: 3,
    userId: 1,
    role: 'pedagogical_responsible',
    permissions: null,
    invitedByUserId: 2,
    joinedAt: '2024-03-01T00:00:00Z',
    isActive: true,
    organization: {
      id: 3,
      name: 'Lycée Marie Curie',
      slug: 'lycee-marie-curie',
      siren: '555666777',
      siret: '55566677700055',
      tvaNumber: 'FR55566677705',
      address: '789 Boulevard de la Science, 33000 Bordeaux',
      phone: '+33555666777',
      isActive: true,
      ownerId: 2,
      createdAt: '2024-03-01T00:00:00Z',
      updatedAt: '2024-03-01T00:00:00Z',
    },
  },
  {
    organizationId: 4,
    userId: 1,
    role: 'admin',
    permissions: null,
    invitedByUserId: null,
    joinedAt: '2024-04-01T00:00:00Z',
    isActive: true,
    organization: {
      id: 4,
      name: 'École Maternelle Les Petits Loups',
      slug: 'ecole-maternelle-les-petits-loups',
      siren: '111222333',
      siret: '11122233300011',
      tvaNumber: 'FR11122233301',
      address: '321 Rue des Enfants, 13000 Marseille',
      phone: '+33111222333',
      isActive: true,
      ownerId: 1,
      createdAt: '2024-04-01T00:00:00Z',
      updatedAt: '2024-04-01T00:00:00Z',
    },
  },
];

/**
 * Simule un appel API pour récupérer les organisations de l'utilisateur
 */
export const fetchUserOrganizations = async (): Promise<OrganizationMembership[]> => {
  // Simuler un délai réseau
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockOrganizations;
};

/**
 * Simule un appel API pour récupérer l'abonnement actif d'une organisation
 */
export const fetchActiveSubscription = async (
  organizationId: number
): Promise<UserSubscription | null> => {
  // Simuler un délai réseau
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockSubscriptions[organizationId] || null;
};

/**
 * Simule un appel API pour récupérer tous les plans d'abonnement
 */
export const fetchSubscriptionPlans = async (): Promise<SubscriptionPlan[]> => {
  // Simuler un délai réseau
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockSubscriptionPlans;
};

