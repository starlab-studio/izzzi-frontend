"use client";

import { useState, useCallback, useMemo } from "react";
import { SearchBar } from "@/components/ui/searchbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import HashtagSection from "@/components/layouts/hashtag";

interface FAQItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string | React.ReactNode;
}

interface TabConfig {
  id: keyof typeof FAQ_DATA;
  label: string;
}

const FAQ_DATA = {
  general: [
    {
      id: "general-1",
      question: "À quoi sert izzzi ?",
      answer: "Izzzi permet de collecter les retours des étudiants en temps réel pour améliorer l'enseignement."
    },
    {
      id: "general-2", 
      question: "Quelle est la différence entre une \"matière\" et une \"classe\" ?",
      answer: (
        <ul className="list-disc list-inside space-y-1">
          <li>Une classe correspond à un groupe d'étudiants.</li>
          <li>Une matière est un enseignement, associé à un intervenant. Une même classe peut regrouper plusieurs matières.</li>
        </ul>
      )
    },
    {
      id: "general-3",
      question: "Que peut-on faire avec les retours ?",
      answer: (
        <div>
          <p className="mb-2">Tous les retours sont centralisés dans un dashboard clair et interactif. Vous pouvez :</p>
          <ul className="list-disc list-inside space-y-1">
            <li>les filtrer par matière ou type de réponse,</li>
            <li>les exporter en un clic,</li>
            <li>générer un QR code pour faciliter l'accès au formulaire,</li>
            <li>relancer les étudiants depuis la plateforme,</li>
            <li>recevoir des alertes automatiques en cas de signaux faibles (positifs ou négatifs) dans les retours.</li>
          </ul>
        </div>
      )
    },
    {
      id: "general-4",
      question: "Les retours sont-ils vraiment anonymes ?",
      answer: "Oui. Par défaut, tous les retours sont anonymes. Dans l'offre Super Izzzi, l'étudiant peut toutefois choisir de lever l'anonymat s'il le souhaite pour un message."
    }
  ],
  usage: [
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
  ],
  fonctionnalites: [
    {
      id: "func-1",
      question: "Quelles sont les fonctionnalités du dashboard ?",
      answer: (
        <div>
          <p className="mb-2">Le dashboard vous permet de :</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Visualiser tous vos retours en temps réel</li>
            <li>Filtrer par matière, classe ou période</li>
            <li>Exporter les données en PDF ou Excel</li>
            <li>Générer des QR codes pour vos questionnaires</li>
            <li>Recevoir des alertes automatiques</li>
          </ul>
        </div>
      )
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
  ],
  donnees: [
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
  ],
  administratif: [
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
} as const;

const FAQ_TABS: TabConfig[] = [
  { id: "usage", label: "Usage" },
  { id: "fonctionnalites", label: "Fonctionnalités" },
  { id: "donnees", label: "Données & confidentialité" },
  { id: "administratif", label: "Gestion administrative" }
] as const;

const FAQAccordionItem = ({ item }: { item: FAQItem }) => (
  <AccordionItem value={item.id} className="w-full">
    <AccordionTrigger>
      {item.question}
    </AccordionTrigger>
    <AccordionContent>
      <div className="font-content text-base leading-none text-content">
        {typeof item.answer === 'string' ? (
          <p>{item.answer}</p>
        ) : (
          item.answer
        )}
      </div>
    </AccordionContent>
  </AccordionItem>
);

const FAQTabButton = ({ 
  tab, 
  isActive, 
  onClick 
}: { 
  tab: TabConfig; 
  isActive: boolean; 
  onClick: (tabId: keyof typeof FAQ_DATA) => void;
}) => (
  <button
    type="button"
    onClick={() => onClick(tab.id)}
    role="tab"
    aria-selected={isActive}
    aria-controls={`tabpanel-${tab.id}`}
    id={`tab-${tab.id}`}
    className={`font-content text-base text-content pb-2 transition-colors ${
      isActive
        ? "border-b-2 border-black font-bold"
        : ""
    }`}
  >
    {tab.label}
  </button>
);


const GeneralFAQSection = ({ items }: { items: readonly FAQItem[] }) => (
  <section className="py-10 mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
    <div className="max-w-[1400px] mx-auto">
      <h2 className="font-title text-[18px] leading-none text-content mb-8 text-left">
        Questions fréquentes
      </h2>
      <div className="flex flex-col lg:flex-row gap-6 justify-center">
        <div className="flex-1 space-y-4" role="list" aria-label="Questions fréquentes - Colonne 1">
          {items.slice(0, Math.ceil(items.length / 2)).map((item) => (
            <Accordion key={item.id} type="single" collapsible role="listitem">
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
        
        <div className="flex-1 space-y-4" role="list" aria-label="Questions fréquentes - Colonne 2">
          {items.slice(Math.ceil(items.length / 2)).map((item) => (
            <Accordion key={item.id} type="single" collapsible role="listitem">
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const TabbedFAQSection = ({ 
  activeTab, 
  currentFAQItems, 
  handleTabChange 
}: { 
  activeTab: keyof typeof FAQ_DATA;
  currentFAQItems: readonly FAQItem[];
  handleTabChange: (tabId: keyof typeof FAQ_DATA) => void;
}) => (
  <section className="py-8 mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
    <div className="max-w-[1400px] mx-auto">
      <h2 className="font-title text-[18px] leading-none text-content mb-6 text-left">
        Autres questions
      </h2>
      
      <nav 
        className="flex flex-wrap gap-4 sm:gap-8 mb-8" 
        role="tablist" 
        aria-label="Catégories de questions"
      >
        {FAQ_TABS.map((tab) => (
          <FAQTabButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={handleTabChange}
          />
        ))}
      </nav>
      
      <div 
        role="tabpanel" 
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="flex flex-col lg:flex-row gap-6"
      >
        <div className="flex-1 space-y-6" role="list" aria-label={`Questions ${FAQ_TABS.find(tab => tab.id === activeTab)?.label} - Colonne 1`}>
          {currentFAQItems.slice(0, Math.ceil(currentFAQItems.length / 2)).map((item) => (
            <Accordion key={item.id} type="single" collapsible role="listitem">
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
        
        <div className="flex-1 space-y-6" role="list" aria-label={`Questions ${FAQ_TABS.find(tab => tab.id === activeTab)?.label} - Colonne 2`}>
          {currentFAQItems.slice(Math.ceil(currentFAQItems.length / 2)).map((item) => (
            <Accordion key={item.id} type="single" collapsible role="listitem">
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<keyof typeof FAQ_DATA>("usage");

  const handleTabChange = useCallback((tabId: keyof typeof FAQ_DATA) => {
    setActiveTab(tabId);
  }, []);

  const currentFAQItems = useMemo(() => FAQ_DATA[activeTab], [activeTab]);
  const generalFAQItems = useMemo(() => FAQ_DATA.general, []);

  return (
    <main>
      <header className="py-10">
        <div className="max-w-[714px] mx-auto px-4 text-center">
          <h1 className="font-title text-[32px] leading-none text-content mb-6">
            Comment peut-on vous aider ?
          </h1>
          
          <div className="flex justify-center">
            <SearchBar 
              placeholder="Tapez votre recherche ici"
              containerClassName="bg-white"
            />
          </div>
        </div>
      </header>
      <section className="bg-white">
        <GeneralFAQSection items={generalFAQItems} />
        <TabbedFAQSection 
          activeTab={activeTab}
          currentFAQItems={currentFAQItems}
          handleTabChange={handleTabChange}
        />
        <HashtagSection />
      </section>
    </main>
  );
}