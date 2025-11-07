"use client";

import * as React from "react";
import { ArrowLeft, MoveUpRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface CgvModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  onPrivacyPolicyClick?: () => void;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

export function CgvModal({
  open,
  onOpenChange,
  className,
  onPrivacyPolicyClick,
  showBackButton = false,
  onBackClick,
}: CgvModalProps) {
  const handleClose = () => {
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-w-[calc(100%-2rem)] sm:max-w-[687px] p-12 gap-10",
          className
        )}
      >
        {/* Back Button (optional) */}
        {showBackButton && (
          <button
            onClick={onBackClick}
            className="flex items-center gap-2 mb-2"
          >
            <ArrowLeft className="h-4 w-4 text-content" />
            <span className="text-[14px] font-content text-content underline decoration-solid">
              Retour aux CDV
            </span>
          </button>
        )}

        {/* Header */}
        <h2 className="text-[18px] font-title text-content leading-normal">
          Condition Générales de Vente
        </h2>

        {/* Content - Scrollable */}
        <div className="flex flex-col gap-7 h-[414px] overflow-y-auto scrollbar-hide relative">
          <div className="text-content font-content">
            <p className="text-[12px] leading-normal mb-0">
              Dernière mise à jour : 17 juillet 2025
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Les présentes Conditions Générales de Vente (CGV) régissent l'utilisation de la plateforme Izzzi, éditée par Jeremy Serval, ci-après dénommée « l'Éditeur », et s'appliquent à tout utilisateur ayant souscrit à une offre gratuite ou payante.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">1. Objet</p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Izzzi est une plateforme en ligne permettant aux établissements, enseignants et responsables pédagogiques de recueillir, gérer et analyser les retours étudiants, de manière anonyme ou non.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              2. Accès à la plateforme
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              L'accès à la plateforme nécessite la création d'un compte utilisateur. L'utilisateur s'engage à fournir des informations exactes et à jour. L'accès peut se faire :
            </p>
            <ul className="list-disc mb-0 pl-6">
              <li className="text-[14px] leading-normal mb-0">
                via une offre gratuite limitée,
              </li>
              <li className="text-[14px] leading-normal">
                ou une offre payante avec des fonctionnalités supplémentaires.
              </li>
            </ul>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              3. Offres et tarification
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Izzzi propose deux types d'offres :
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[12px] font-bold leading-normal mb-0">
              Offre gratuite
            </p>
            <ul className="list-disc mb-0 pl-6">
              <li className="text-[14px] leading-normal mb-0">
                Accès complet pendant 4 mois (période d'essai).
              </li>
              <li className="text-[14px] leading-normal mb-0">Passé ce délai :</li>
              <ul className="list-disc pl-6">
                <li className="text-[14px] leading-normal mb-0">
                  5 retours visibles par matière,
                </li>
                <li className="text-[14px] leading-normal mb-0">
                  5 classes actives maximum,
                </li>
                <li className="text-[14px] leading-normal mb-0">
                  150 retours maximum par classe,
                </li>
                <li className="text-[14px] leading-normal mb-0">
                  Fonctions de relance, export, QR code et alertes incluses.
                </li>
                <li className="text-[14px] leading-normal">
                  Les retours supplémentaires sont enregistrés mais masqués.
                </li>
              </ul>
            </ul>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[12px] font-bold leading-normal mb-0">
              Offre Super Izzzi (payante)
            </p>
            <ul className="list-disc mb-0 pl-6">
              <li className="text-[14px] leading-normal mb-0">
                Retours illimités par matière,
              </li>
              <li className="text-[14px] leading-normal mb-0">
                Nombre de classes illimité,
              </li>
              <li className="text-[14px] leading-normal mb-0">
                Possibilité pour les étudiants de lever l'anonymat,
              </li>
              <li className="text-[14px] leading-normal">
                Accès à toutes les fonctionnalités sans restriction.
              </li>
            </ul>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Les prix sont indiqués en euros, toutes taxes comprises (TTC), sur la page Tarifs de la plateforme. L'Éditeur se réserve le droit de modifier les prix à tout moment. Toute modification de tarif sera communiquée à l'utilisateur avant son renouvellement.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              4. Modalités de paiement
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Les paiements sont effectués en ligne par carte bancaire via un prestataire sécurisé.
            </p>
            <p className="text-[14px] leading-normal mb-0">
              L'abonnement est reconduit tacitement à chaque échéance (mensuelle ou annuelle) sauf résiliation par l'utilisateur (voir article 5). Une facture est disponible dans l'espace personnel de l'utilisateur après chaque paiement.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              5. Résiliation
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              L'utilisateur peut résilier son abonnement à tout moment depuis son espace personnel. Toute période entamée reste due, aucun remboursement ne sera effectué pour un mois en cours. L'Éditeur peut suspendre ou supprimer un compte en cas de non-respect des présentes CGV.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              6. Propriété intellectuelle
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Tous les contenus, éléments graphiques, marques, textes et fonctionnalités de la plateforme sont la propriété exclusive de l'Éditeur. Toute reproduction, diffusion ou utilisation non autorisée est strictement interdite.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              7. Données personnelles
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              Les données collectées sont traitées conformément au Règlement Général sur la Protection des Données (RGPD). Pour plus d'informations, consultez notre{" "}
              <button
                onClick={onPrivacyPolicyClick}
                className="underline decoration-solid text-[14px] font-content text-content"
              >
                Politique de Confidentialité
              </button>
              .
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              8. Responsabilité
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              La plateforme est fournie en l'état. L'Éditeur s'engage à tout mettre en œuvre pour assurer son bon fonctionnement, sans garantie d'absence d'erreurs ou d'interruptions.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal mb-0">
              L'Éditeur ne saurait être tenu responsable en cas de perte de données, d'accès non autorisé, ou de dommages liés à l'utilisation de la plateforme.
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] font-bold leading-normal mb-0">
              9. Loi applicable
            </p>
            <p className="text-[14px] leading-normal mb-0">&nbsp;</p>
            <p className="text-[14px] leading-normal">
              Les présentes CGV sont régies par la loi française. En cas de litige, une solution amiable sera recherchée. À défaut, les tribunaux compétents seront ceux du ressort de Paris.
            </p>
          </div>
        </div>

        {/* Footer with Close Button */}
        <div className="flex gap-7 items-center">
          <CustomButton
            onClick={handleClose}
            variant="ghost"
            className="flex items-center justify-start gap-2.5 px-0 py-0 h-auto font-content text-base text-content"
          >
            Fermer
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}

