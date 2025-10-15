"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { MoveUpRight, Info } from "lucide-react";

export interface ComparisonRow {
  label: string;
  izzzi: string;
  superIzzzi: string;
}

interface PricingComparisonProps {
  onIzzziCtaClick?: () => void;
  onSuperIzzziCtaClick?: () => void;
  billingPeriod?: "annual" | "monthly";
}

const PricingComparison: React.FC<PricingComparisonProps> = ({
  onIzzziCtaClick,
  onSuperIzzziCtaClick,
  billingPeriod = "annual",
}) => {
  const [selectedPlan, setSelectedPlan] = useState<"izzzi" | "superIzzzi">("superIzzzi");
  const startingPrice = billingPeriod === "monthly" ? "22€" : "19€";
  const comparisonData: ComparisonRow[] = [
    { label: "Nombre de classes actives", izzzi: "Illimité", superIzzzi: "Illimité" },
    { label: "Matières par classe", izzzi: "Illimité", superIzzzi: "Illimité" },
    { label: "Retours visibles par matière", izzzi: "5 par matière (après 4 mois)", superIzzzi: "Illimité" },
    { label: "Retours au-delà", izzzi: "Enregistrés, masqués", superIzzzi: "Visibles" },
    { label: "Anonymat des retours", izzzi: "Oui (obligatoire)", superIzzzi: "Oui + levée possible (bientôt disponible)" },
    { label: "Envoi automatique du formulaire", izzzi: "Non", superIzzzi: "Oui (début + fin) (bientôt disponible)" },
    { label: "Relance manuelle (bouton)", izzzi: "Oui", superIzzzi: "Oui" },
    { label: "Export CSV", izzzi: "Oui", superIzzzi: "Oui" },
    { label: "QR code & lien d'accès", izzzi: "Oui", superIzzzi: "Oui" },
    { label: "IA – alertes négatives", izzzi: "Oui", superIzzzi: "Oui" },
    { label: "IA – alertes positives", izzzi: "Oui", superIzzzi: "Oui" },
    { label: "Traite des alertes", izzzi: "Oui (commentaire possible)", superIzzzi: "Oui + réponse auto par IA" },
    { label: "Branding personnalisé", izzzi: "Non", superIzzzi: "Oui (bientôt disponible)" },
    { label: "Suppression du logo izzzi", izzzi: "Non", superIzzzi: "Oui (bientôt disponible)" },
  ];

  return (
    <div className="flex flex-col gap-8 md:gap-[50px] w-full">
      <h2 className="font-title text-2xl md:text-subtitle text-content">Comparez nos plans</h2>
      
      <div className="md:hidden flex items-center gap-4 w-full">
        <button
          onClick={() => setSelectedPlan("izzzi")}
          className={`${
            selectedPlan === "izzzi"
              ? "bg-content text-background-muted"
              : "bg-background-muted border border-input-normal text-content"
          } rounded-[30px] px-[18px] py-4 transition-colors flex-1`}
        >
          <p className="font-title text-sm text-center">👌🏻 Izzzi</p>
        </button>
        <button
          onClick={() => setSelectedPlan("superIzzzi")}
          className={`${
            selectedPlan === "superIzzzi"
              ? "bg-content text-background-muted"
              : "bg-background-muted border border-input-normal text-content"
          } rounded-[30px] px-[18px] py-4 transition-colors flex-1`}
        >
          <p className="font-title text-sm text-center">🙌 Super Izzzi</p>
        </button>
      </div>

      <div className="md:hidden bg-white border border-input-normal rounded-lg overflow-hidden">
        <div className="bg-background-muted border-b border-input-normal px-6 py-8">
          <div className="flex flex-col gap-[18px] items-center">
            <div className="bg-white border border-input-normal rounded-[30px] px-10 py-5">
              <p className="font-title text-sm text-content">
                {selectedPlan === "izzzi" ? "👌🏻 Izzzi" : "🙌 Super Izzzi"}
              </p>
            </div>
            
            {selectedPlan === "izzzi" ? (
              <>
                <div className="flex flex-col gap-2.5 items-center">
                  <div className="flex items-end gap-1.5">
                    <p className="font-title text-lg text-content">0€</p>
                    <p className="font-content text-sm text-content">par mois</p>
                  </div>
                  <p className="font-content text-[10px] text-content">(4 mois d&apos;essai illimités)</p>
                </div>
                <Button
                  className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[18px] py-4 rounded-lg text-sm w-full"
                  onClick={onIzzziCtaClick}
                >
                  <span className="font-content">Démarrer l&apos;essai gratuit</span>
                  <MoveUpRight className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-2 items-center">
                  <p className="font-content text-[10px] text-content">À partir de</p>
                  <div className="flex items-end gap-1.5">
                    <p className="font-title text-lg text-content">{startingPrice}</p>
                    <p className="font-content text-sm text-content">par mois / classe</p>
                  </div>
                </div>
                <Button
                  className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[18px] py-4 rounded-lg text-sm w-full"
                  onClick={onSuperIzzziCtaClick}
                >
                  <span className="font-content">Je passe en mode illimité</span>
                  <MoveUpRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="divide-y divide-input-normal">
          {comparisonData.map((row, index) => (
            <div key={index} className="flex flex-col gap-5 items-center px-6 py-6">
              <p className="font-title text-sm text-content text-center">{row.label}</p>
              <p className="font-content text-sm text-content text-center">
                {selectedPlan === "izzzi" ? row.izzzi : row.superIzzzi}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Full Comparison Table */}
      <div className="hidden md:block bg-white border border-input-normal rounded-lg overflow-hidden">
        {/* Header with pricing cards */}
        <div className="bg-background-muted border-b border-input-normal px-[30px] py-8">
          <div className="grid grid-cols-3 gap-8">
            {/* Empty cell for labels column */}
            <div />
            
            {/* Izzzi Plan Header */}
            <div className="flex flex-col gap-[18px] items-center">
              <div className="bg-white border border-input-normal rounded-[30px] px-10 py-5">
                <p className="font-title text-sm text-content">👌🏻 Izzzi</p>
              </div>
              <div className="flex flex-col gap-2.5 items-center">
                <div className="flex items-end gap-1.5">
                  <p className="font-title text-lg text-content">0€</p>
                  <p className="font-content text-sm text-content">par mois</p>
                </div>
                <p className="font-content text-[10px] text-content">(4 mois d&apos;essai illimités)</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg"
                  onClick={onIzzziCtaClick}
                >
                  <span className="font-content text-base">Démarrer l&apos;essai gratuit</span>
                  <MoveUpRight className="w-4 h-4" />
                </Button>
                <button className="w-4 h-4 text-content hover:text-primary-dark transition-colors">
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-[18px] items-center">
              <div className="bg-white border border-input-normal rounded-[30px] px-10 py-5">
                <p className="font-title text-sm text-content">🙌 Super Izzzi</p>
              </div>
              <div className="flex flex-col gap-2 items-center">
                <p className="font-content text-[10px] text-content">À partir de</p>
                <div className="flex items-end gap-1.5">
                  <p className="font-title text-lg text-content">{startingPrice}</p>
                  <p className="font-content text-sm text-content">par mois / classe</p>
                </div>
              </div>
              <Button
                className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg"
                onClick={onSuperIzzziCtaClick}
              >
                <span className="font-content text-base">Je passe en mode illimité</span>
                <MoveUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-input-normal">
          {comparisonData.map((row, index) => (
            <div key={index} className="grid grid-cols-3 gap-8 px-[30px] py-6">
              <p className="font-title text-sm text-content">{row.label}</p>
              <p className="font-content text-sm text-content text-center">{row.izzzi}</p>
              <p className="font-content text-sm text-content text-center">{row.superIzzzi}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingComparison;

