import { PricingPlan } from "@/types";



// TODO: Remplacer par des appels API pour récupérer les plans depuis le backend
export const pricingPlans: PricingPlan[] = [
  {
    id: "izzzi",
    title: "Izzzi",
    badge: "👌🏻 Izzzi",
    price: "0€",
    priceSubtext: "/ mois",
    ctaText: "Démarrer mes 4 mois gratuits",
    features: [
      {
        text: "4 mois d'essai illimités",
        subtext: "(matières, classes, retours)",
      },
      {
        text: "Puis 5 retours visibles par matière",
        subtext: "(les autres sont enregistrés mais masqués)",
      },
      {
        text: "Anonymat garanti pour tous les retours",
      },
      {
        text: "Relance manuelle possible",
        subtext: "(bouton à cliquer)",
      },
      {
        text: "Export des retours en CSV à tout moment",
      },
      {
        text: "QR code généré automatiquement",
      },
      {
        text: "IA avancée",
        subtext: "(alertes négatives & alertes positives)",
      },
      {
        text: "Page de suivi des alertes",
        subtext: "(notifications, commentaires possibles)",
      },
    ],
    additionalSection: {
      title: "Au-delà des 4 mois :",
      features: [
        { text: "Vos classes restent actives" },
        { text: "Les retours visibles sont limités à 5 par matière" },
      ],
    },
    detailsButtonText: "Voir les détails du plan",
    variant: "default",
  },
  {
    id: "super-izzzi",
    title: "Super Izzzi",
    badge: "🙌 Super Izzzi",
    price: "19€",
    priceSubtext: "par mois / par classe",
    ctaText: "Je passe en mode illimité",
    features: [
      {
        text: "Tout ce qu'il y a dans le plan gratuit, et en plus :",
      },
      {
        text: "Nombre de retours illimité",
      },
      {
        text: "IA générative pour répondre aux alertes",
        subtext: "(un mail prêt à envoyer en un clic)",
      },
      {
        text: "Levée d'anonymat activable par l'étudiant",
        subtext: "(Bientôt disponible)",
      },
      {
        text: "Formulaires personnalisables",
        subtext: "(Bientôt disponible)",
      },
      {
        text: "Envoi automatique du formulaire",
        subtext: "(Bientôt disponible)",
      },
      {
        text: "Branding personnalisé (couleurs, logo)",
        subtext: "(Au début et à la fin du cours. Bientôt disponible)",
      },
      {
        text: "Suppression du logo izzzi",
        subtext: "(Bientôt disponible)",
      },
    ],
    detailsButtonText: "Voir les détails du plan",
    variant: "premium",
  },
];

// TODO: Cette logique devrait être synchronisée avec le backend
export const calculatePrice = (
  numberOfClasses: number,
  billingPeriod: "annual" | "monthly" = "annual"
): number => {
  if (billingPeriod === "monthly") {
    // Tarifs mensuels
    if (numberOfClasses <= 5) return 25;
    if (numberOfClasses <= 10) return 22;
    if (numberOfClasses <= 15) return 20;
    return 17; // 16-20+
  } else {
    // Tarifs annuels (avec réduction de ~30%)
    if (numberOfClasses <= 5) return 19;
    if (numberOfClasses <= 10) return 17;
    if (numberOfClasses <= 15) return 15;
    return 13; // 16-20+
  }
};

// TODO: Remplacer par un appel API réel
export const fetchPricingPlans = async (): Promise<PricingPlan[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(pricingPlans);
    }, 100);
  });
};

// TODO: Remplacer par un appel API réel
export const fetchPricingTiers = async (billingPeriod: "annual" | "monthly") => {
  const tiers = billingPeriod === "monthly"
    ? [
        { minClasses: 1, maxClasses: 5, pricePerClass: 25 },
        { minClasses: 6, maxClasses: 10, pricePerClass: 22 },
        { minClasses: 11, maxClasses: 15, pricePerClass: 20 },
        { minClasses: 16, maxClasses: 20, pricePerClass: 17 },
      ]
    : [
        { minClasses: 1, maxClasses: 5, pricePerClass: 19 },
        { minClasses: 6, maxClasses: 10, pricePerClass: 17 },
        { minClasses: 11, maxClasses: 15, pricePerClass: 15 },
        { minClasses: 16, maxClasses: 20, pricePerClass: 13 },
      ];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tiers);
    }, 100);
  });
};

