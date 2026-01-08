"use client";

import * as React from "react";
import { MoveUpRight, Eye, Clock, Check, Plus } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { FormType } from "@/types/class";
import { cn } from "@/lib/utils";

interface FormTypeModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  formTypes?: FormType[];
  selectedFormTypeId?: string | null;
  onSubmit?: (formTypeId: string) => void;
  onCancel?: () => void;
  className?: string;
}

export function FormTypeModal({
  open,
  onOpenChange,
  formTypes = [],
  selectedFormTypeId,
  onSubmit,
  className,
}: FormTypeModalProps) {
  const [previewFormTypeId, setPreviewFormTypeId] = React.useState<string | null>(
    selectedFormTypeId || null
  );

  React.useEffect(() => {
    if (selectedFormTypeId) {
      setPreviewFormTypeId(selectedFormTypeId);
    }
  }, [selectedFormTypeId]);

  const handleSubmit = () => {
    if (previewFormTypeId && onSubmit) {
      onSubmit(previewFormTypeId);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const defaultFormTypes: (FormType & { description: string; example?: string })[] = [
    {
      id: "basic",
      name: "Basique",
      description: "Adapté a tous les cours",
    },
    {
      id: "technical",
      name: "Adapté aux cours techniques",
      description: "Ex : ReactJS, HTML/CSS, Gitlab ...",
    },
    {
      id: "soft-skills",
      name: "Adapté aux soft skills",
      description: "Ex : Améliorer ses compétences de présentation ...",
    },
    {
      id: "software",
      name: "Adapté aux cours logiciel",
      description: "Ex : Figma, Webflow, Hubspot ...",
    },
    {
      id: "custom",
      name: "Créer mes formulaires",
      description: "Bientôt disponible",
      example: "disabled",
    },
  ];

  const displayFormTypes = formTypes.length > 0 
    ? formTypes.map(ft => ({
        ...ft,
        description: ft.description || "",
        example: undefined,
      }))
    : defaultFormTypes;

  const selectedFormType = displayFormTypes.find((ft) => ft.id === previewFormTypeId);

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("max-h-[90vh] bg-background overflow-hidden w-[90vw]", className)}
      contentProps={{
        className: "max-h-[90vh] flex flex-col overflow-x-hidden",
      }}
    >
      <div className="flex flex-col gap-2 sm:gap-3 lg:gap-4 overflow-y-auto overflow-x-hidden flex-1 p-6 sm:p-8 lg:p-12 relative w-full scrollbar-hide md:scrollbar-hide min-w-0">
        <DialogTitle className="text-[16px] sm:text-[18px] font-title text-content leading-normal">
          Deux moments clés pour recueillir les retours des étudiants
        </DialogTitle>

        <div className="flex gap-2 items-center">
          <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-content shrink-0" />
          <p className="text-[11px] sm:text-[12px] font-content text-content">
            <span className="font-bold">Pendant le cours : </span>
            pour recueillir des retours à chaud,
          </p>
        </div>

        <div className="flex gap-2 items-start">
          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-content mt-0.5 shrink-0" />
          <p className="text-[11px] sm:text-[12px] font-content text-content">
            <span className="font-bold">À la fin du cours : </span>
            pour évaluer l'ensemble du cours (Ce formulaire est généré automatiquement).
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
          <div className="flex flex-col w-full lg:flex-1 relative">
            <div className="flex flex-col gap-3 sm:gap-4 lg:gap-4 w-full">
              {displayFormTypes.map((formType) => {
                const isSelected = previewFormTypeId === formType.id;
                const isDisabled = formType.example === "disabled";

                return (
                  <button
                    key={formType.id}
                    type="button"
                    onClick={() => !isDisabled && setPreviewFormTypeId(formType.id)}
                    disabled={isDisabled}
                    className={cn(
                      "rounded-lg p-2 sm:p-2 flex items-center gap-4 sm:gap-5 lg:gap-[21px] text-left transition-all w-full",
                      isSelected
                        ? "bg-secondary-dark"
                        : "bg-background border border-input-normal hover:border-input-normal/80",
                      isDisabled && "opacity-30 cursor-not-allowed"
                    )}
                  >
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-white flex items-center justify-center">
                        {isDisabled ? (
                          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                        ) : (
                          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1">
                      <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-title text-content leading-normal">
                        {formType.name}
                      </p>
                      <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-content text-content leading-normal">
                        {formType.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:flex-1 bg-white border border-input-normal rounded-lg p-6 sm:p-8 lg:p-12 flex flex-col gap-4 sm:gap-5 lg:gap-6 items-center justify-center">
            {selectedFormType ? (
              <>
                <div className="relative shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-background border border-input-normal flex items-center justify-center">
                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-bold font-content text-content text-center">
                  Sélectionner un type de formulaire pour le prévisualiser
                </p>
              </>
            ) : (
              <>
                <div className="relative shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-background border border-input-normal flex items-center justify-center">
                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-bold font-content text-content text-center">
                  Sélectionner un type de formulaire pour le prévisualiser
                </p>
              </>
            )}
          </div>
         
        </div>
        <div className="flex justify-end mt-4 lg:mt-auto">
              <CustomButton
                type="button"
                onClick={handleSubmit}
                disabled={!previewFormTypeId}
                className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-2 sm:py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-sm sm:text-base text-content disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Valider
                <MoveUpRight className="h-4 w-4" />
              </CustomButton>
          </div>
      </div>
    </Modal>
  );
}

