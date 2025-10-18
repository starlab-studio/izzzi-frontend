import { FAQCategory, TabConfig } from "@/types/faq";

export const FAQ_DATA: readonly FAQCategory[] = [
  {
    id: "general",
    label: "Questions fréquentes",
    items: [
      {
        id: "general-1",
        question: "À quoi sert izzzi ?",
        answer: "Izzzi permet de collecter les retours des étudiants en temps réel pour améliorer l'enseignement."
      },
      {
        id: "general-2", 
        question: "Quelle est la différence entre une \"matière\" et une \"classe\" ?",
        answer: {
          paragraph: "Voici la différence :",
          list: [
            "Une classe correspond à un groupe d'étudiants.",
            "Une matière est un enseignement, associé à un intervenant. Une même classe peut regrouper plusieurs matières."
          ]
        }
      },
      {
        id: "general-3",
        question: "Que peut-on faire avec les retours ?",
        answer: {
          paragraph: "Tous les retours sont centralisés dans un dashboard clair et interactif. Vous pouvez :",
          list: [
            "les filtrer par matière ou type de réponse",
            "les exporter en un clic",
            "générer un QR code pour faciliter l'accès au formulaire",
            "relancer les étudiants depuis la plateforme",
            "recevoir des alertes automatiques en cas de signaux faibles (positifs ou négatifs) dans les retours"
          ]
        }
      },
      {
        id: "general-4",
        question: "Les retours sont-ils vraiment anonymes ?",
        answer: "Oui. Par défaut, tous les retours sont anonymes. Dans l'offre Super Izzzi, l'étudiant peut toutefois choisir de lever l'anonymat s'il le souhaite pour un message."
      }
    ]
  },
  {
    id: "usage",
    label: "Usage",
    items: [
      {
        id: "usage-1",
        question: "Comment créer un nouveau cours ?",
        answer: "Pour créer un nouveau cours, rendez-vous dans votre dashboard et cliquez sur 'Nouveau cours'. Vous pourrez ensuite configurer les paramètres et inviter vos étudiants."
      },
      {
        id: "usage-2", 
        question: "Comment partager un questionnaire avec mes étudiants ?",
        answer: "Une fois votre cours créé, vous pouvez générer un QR code ou un lien de partage directement depuis votre dashboard. Les étudiants peuvent scanner le QR code ou cliquer sur le lien pour accéder au questionnaire."
      },
      {
        id: "usage-3",
        question: "Puis-je utiliser izzzi pendant le cours ?",
        answer: "Oui, izzzi est conçu pour être utilisé en temps réel pendant vos cours. Les étudiants peuvent donner leurs retours instantanément, et vous pouvez voir les résultats en direct."
      }
    ]
  },
  {
    id: "fonctionnalites",
    label: "Fonctionnalités",
    items: [
      {
        id: "func-1",
        question: "Quelles sont les fonctionnalités du dashboard ?",
        answer: {
          paragraph: "Le dashboard vous permet de :",
          list: [
            "Visualiser tous vos retours en temps réel",
            "Filtrer par matière, classe ou période",
            "Exporter les données en PDF ou Excel",
            "Générer des QR codes pour vos questionnaires",
            "Recevoir des alertes automatiques"
          ]
        }
      },
      {
        id: "func-2",
        question: "Comment fonctionnent les alertes automatiques ?",
        answer: "Les alertes se déclenchent automatiquement quand izzzi détecte des signaux faibles dans les retours (positifs ou négatifs). Vous recevez une notification par email pour vous permettre d'agir rapidement."
      },
      {
        id: "func-3",
        question: "Puis-je personnaliser les questionnaires ?",
        answer: "Actuellement, les questionnaires sont standardisés pour garantir une cohérence dans l'analyse. La personnalisation des questionnaires est prévue dans une prochaine mise à jour."
      }
    ]
  },
  {
    id: "donnees",
    label: "Données & confidentialité",
    items: [
      {
        id: "data-1",
        question: "Les retours sont-ils vraiment anonymes ?",
        answer: "Oui. Par défaut, tous les retours sont anonymes. Dans l'offre Super Izzzi, l'étudiant peut toutefois choisir de lever l'anonymat s'il le souhaite pour un message."
      },
      {
        id: "data-2",
        question: "Comment sont stockées mes données ?",
        answer: "Vos données sont stockées de manière sécurisée sur des serveurs européens conformes au RGPD. Nous ne partageons jamais vos données avec des tiers sans votre consentement explicite."
      },
      {
        id: "data-3",
        question: "Puis-je supprimer mes données ?",
        answer: "Oui, vous pouvez demander la suppression de vos données à tout moment en contactant notre équipe. Nous nous engageons à traiter votre demande dans les plus brefs délais."
      }
    ]
  },
  {
    id: "administratif",
    label: "Gestion administrative",
    items: [
      {
        id: "admin-1",
        question: "Comment gérer les accès de mon équipe ?",
        answer: "En tant qu'administrateur, vous pouvez inviter des membres de votre équipe et définir leurs permissions. Chaque membre peut avoir des droits différents selon son rôle."
      },
      {
        id: "admin-2",
        question: "Comment facturer l'utilisation de izzzi ?",
        answer: "La facturation se fait selon le nombre d'utilisateurs actifs et de questionnaires envoyés. Vous pouvez consulter votre consommation en temps réel dans votre espace administrateur."
      },
      {
        id: "admin-3",
        question: "Puis-je intégrer izzzi avec mon LMS existant ?",
        answer: "Oui, izzzi propose des intégrations avec les principaux LMS (Moodle, Canvas, etc.). Contactez notre équipe pour configurer l'intégration selon vos besoins."
      }
    ]
  }
] as const;

export const getFAQCategory = (id: string): FAQCategory | undefined => {
  return FAQ_DATA.find(category => category.id === id);
};

export const getGeneralFAQCategory = (): FAQCategory | undefined => {
  return getFAQCategory("general");
};

export const getTabbedFAQCategories = (): FAQCategory[] => {
  return FAQ_DATA.filter(category => category.id !== "general");
};
