"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { SearchBar } from "@/components/ui/searchbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import HashtagSection from "@/components/layouts/hashtag";
import { FAQItem, TabConfig, FAQCategory, FAQAnswer } from "@/types/faq";
import { useFAQCategories } from "@/hooks/faq/useFAQCategories";

const renderFAQAnswer = (answer: FAQAnswer) => {
  if (typeof answer === 'string') {
    return <p>{answer}</p>;
  }
  return (
    <div>
      <p className="mb-2">{answer.paragraph}</p>
      <ul className="list-disc list-inside space-y-1">
        {answer.list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const FAQAccordionItem = ({ item }: { item: FAQItem }) => (
  <AccordionItem value={item.id} className="w-full">
    <AccordionTrigger className="text-left">
      {item.question}
    </AccordionTrigger>
    <AccordionContent>
      <div className="font-content text-sm sm:text-base leading-relaxed text-content">
        {renderFAQAnswer(item.answer)}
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
  onClick: (tabId: string) => void;
}) => (
  <button
    type="button"
    onClick={() => onClick(tab.id)}
    role="tab"
    aria-selected={isActive}
    aria-controls={`tabpanel-${tab.id}`}
    id={`tab-${tab.id}`}
    className={`font-content text-sm sm:text-base text-content transition-colors whitespace-nowrap inline-block leading-none ${
      isActive
        ? "border-b-2 border-black font-bold relative"
        : ""
    }`}
  >
    {tab.label}
  </button>
);


const GeneralFAQSection = ({ category }: { category: FAQCategory }) => (
  <section className="py-6 sm:py-8 lg:py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="font-title text-lg sm:text-xl lg:text-2xl leading-tight text-content mb-6 sm:mb-8 text-left">
        {category.label}
      </h2>
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <div className="flex-1 space-y-5">
          {category.items.filter((_, index) => index % 2 === 0).map((item) => (
            <Accordion key={item.id} type="single" collapsible>
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
        <div className="flex-1 space-y-5">
          {category.items.filter((_, index) => index % 2 === 1).map((item) => (
            <Accordion key={item.id} type="single" collapsible>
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
  currentCategory, 
  handleTabChange,
  tabbedCategories
}: { 
  activeTab: string;
  currentCategory: FAQCategory | undefined;
  handleTabChange: (tabId: string) => void;
  tabbedCategories: FAQCategory[];
}) => (
  <section className="py-6 sm:py-8 lg:py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="font-title text-lg sm:text-xl lg:text-2xl leading-tight text-content mb-6 sm:mb-8 text-left">
        Autres questions
      </h2>
      
      <nav 
        className="flex flex-wrap gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8" 
        role="tablist" 
        aria-label="Catégories de questions"
      >
        {tabbedCategories.map((category) => (
          <FAQTabButton
            key={category.id}
            tab={{ id: category.id, label: category.label }}
            isActive={activeTab === category.id}
            onClick={handleTabChange}
          />
        ))}
      </nav>
      
      <div 
        role="tabpanel" 
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="flex flex-col lg:flex-row gap-4 sm:gap-6"
      >
        <div className="flex-1 space-y-5">
          {(currentCategory?.items || []).filter((_, index) => index % 2 === 0).map((item) => (
            <Accordion key={item.id} type="single" collapsible>
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
        <div className="flex-1 space-y-5">
          {(currentCategory?.items || []).filter((_, index) => index % 2 === 1).map((item) => (
            <Accordion key={item.id} type="single" collapsible>
              <FAQAccordionItem item={item} />
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default function FAQ() {
  const { data: categories = [] } = useFAQCategories();
  const [activeTab, setActiveTab] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;
    const query = searchQuery.toLowerCase();
    
    return categories.map(cat => ({
      ...cat,
      items: cat.items.filter(item => {
        const questionMatch = item.question.toLowerCase().includes(query);
        const answerMatch = typeof item.answer === 'string'
          ? item.answer.toLowerCase().includes(query)
          : (item.answer.paragraph.toLowerCase().includes(query) || item.answer.list.some(l => l.toLowerCase().includes(query)));
        return questionMatch || answerMatch;
      })
    })).filter(cat => cat.items.length > 0);
  }, [categories, searchQuery]);

  const generalCategory = useMemo(() => filteredCategories.find((c) => c.id === "general"), [filteredCategories]);
  const tabbedCategories = useMemo(() => filteredCategories.filter((c) => c.id !== "general"), [filteredCategories]);
  const currentCategory = useMemo(() => filteredCategories.find((c) => c.id === activeTab), [filteredCategories, activeTab]);

  useEffect(() => {
    if (tabbedCategories.length > 0) {
      if (!activeTab || !tabbedCategories.find(c => c.id === activeTab)) {
        setActiveTab(tabbedCategories[0].id);
      }
    } else {
      setActiveTab("");
    }
  }, [tabbedCategories, activeTab]);

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
  }, []);

  const onSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  return (
    <main className="pt-16 md:pt-24">
      <header className="py-6 sm:py-8 lg:py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-title text-subtitle leading-tight text-content mb-4 sm:mb-6">
            Comment peut-on vous aider ?
          </h1>
          <div className="flex justify-center">
            <SearchBar 
              placeholder="Tapez votre recherche ici"
              onChange={onSearchChange}
              containerClassName="bg-white w-full max-w-md"
              height={45}
            />
          </div>
        </div>
      </header>
      <section className="bg-white">
        {generalCategory && <GeneralFAQSection category={generalCategory} />}
        {tabbedCategories.length > 0 && (
          <TabbedFAQSection 
            activeTab={activeTab}
            currentCategory={currentCategory}
            handleTabChange={handleTabChange}
            tabbedCategories={tabbedCategories}
          />
        )}
        <HashtagSection />
      </section>
    </main>
  );
}