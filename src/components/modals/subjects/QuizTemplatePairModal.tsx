"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MoveUpRight, Eye, Clock, Check, Plus } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { QuizTemplatePair, QuizTemplate } from "@/services/quiz-template.service";
import { useQuizTemplatePairs, useQuizTemplate } from "@/hooks/quiz";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui";

interface QuizTemplatePairModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  selectedPairId?: string | null;
  onSubmit?: (pairId: string) => void;
  onCancel?: () => void;
  className?: string;
  isModifyMode?: boolean;
}

export function QuizTemplatePairModal({
  open,
  onOpenChange,
  selectedPairId,
  onSubmit,
  onCancel,
  className,
  isModifyMode = false,
}: QuizTemplatePairModalProps) {
  const router = useRouter();
  const [previewPairId, setPreviewPairId] = React.useState<string | null>(
    selectedPairId || null
  );
  const [previewTemplateId, setPreviewTemplateId] = React.useState<string | null>(null);

  const { data: pairs, isLoading: loadingPairs } = useQuizTemplatePairs();
  const { data: previewTemplate, isLoading: loadingTemplate } = useQuizTemplate(previewTemplateId);

  React.useEffect(() => {
    if (selectedPairId) {
      setPreviewPairId(selectedPairId);
    }
  }, [selectedPairId]);

  React.useEffect(() => {
    if (previewPairId && pairs) {
      const pair = pairs.find((p) => p.id === previewPairId);
      if (pair) {
        // Preview the during_course template by default
        setPreviewTemplateId(pair.duringCourse.id);
      }
    }
  }, [previewPairId, pairs]);

  const handlePairClick = (pairId: string) => {
    setPreviewPairId(pairId);
    const pair = pairs?.find((p) => p.id === pairId);
    if (pair) {
      setPreviewTemplateId(pair.duringCourse.id);
    }
  };

  const handleTemplateSwitch = (templateId: string) => {
    setPreviewTemplateId(templateId);
  };

  const handleSubmit = () => {
    if (previewPairId && onSubmit) {
      onSubmit(previewPairId);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCreateCustomForm = () => {
    // Navigate directly - the page change will close the modal naturally
    router.push("/quizzes/create");
  };

  const selectedPair = pairs?.find((p) => p.id === previewPairId);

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
          {/* Liste des paires */}
          <div className="flex flex-col w-full lg:flex-1 relative">
            <div className="flex flex-col gap-3 sm:gap-4 lg:gap-4 w-full">
              {loadingPairs ? (
                <div className="flex items-center justify-center py-8">
                  <Spinner message="Chargement des duos..." />
                </div>
              ) : pairs && pairs.length > 0 ? (
                <>
                  {pairs.map((pair) => {
                    const isSelected = previewPairId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => handlePairClick(pair.id)}
                        className={cn(
                          "rounded-lg p-2 sm:p-2 flex items-center gap-4 sm:gap-5 lg:gap-[21px] text-left transition-all w-full",
                          isSelected
                            ? "bg-secondary-dark"
                            : "bg-background border border-input-normal hover:border-input-normal/80"
                        )}
                      >
                        <div className="relative shrink-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-white flex items-center justify-center">
                            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 min-w-0 flex-1">
                          <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-title text-content leading-normal">
                            {pair.name}
                          </p>
                          <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-content text-content leading-normal">
                            {pair.description || `${pair.duringCourse.questionsCount} questions pendant le cours, ${pair.afterCourse.questionsCount} questions après le cours`}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                  {/* Bouton "Créer mes formulaires" */}
                  <button
                    type="button"
                    onClick={handleCreateCustomForm}
                    className={cn(
                      "rounded-lg p-2 sm:p-2 flex items-center gap-4 sm:gap-5 lg:gap-[21px] text-left transition-all w-full",
                      "bg-background border border-input-normal hover:border-input-normal/80"
                    )}
                  >
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-white flex items-center justify-center">
                        <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1">
                      <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-title text-content leading-normal">
                        Créer mes formulaires
                      </p>
                      <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-content text-content leading-normal">
                        Créer un formulaire personnalisé
                      </p>
                    </div>
                  </button>
                </>
              ) : (
                <div className="text-center py-8 text-muted-foreground font-content">
                  Aucun duo disponible
                </div>
              )}
            </div>
          </div>

          {/* Aperçu du formulaire */}
          <div className="w-full lg:flex-1 bg-white border border-input-normal rounded-lg p-6 sm:p-8 lg:p-12 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {selectedPair ? (
              <>
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => handleTemplateSwitch(selectedPair.duringCourse.id)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-content transition-colors",
                      previewTemplateId === selectedPair.duringCourse.id
                        ? "bg-content text-white"
                        : "bg-background-muted text-content hover:bg-background"
                    )}
                  >
                    <Clock className="w-4 h-4 inline mr-2" />
                    Pendant le cours
                  </button>
                  <button
                    onClick={() => handleTemplateSwitch(selectedPair.afterCourse.id)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-content transition-colors",
                      previewTemplateId === selectedPair.afterCourse.id
                        ? "bg-content text-white"
                        : "bg-background-muted text-content hover:bg-background"
                    )}
                  >
                    <Check className="w-4 h-4 inline mr-2" />
                    Après le cours
                  </button>
                </div>
                {loadingTemplate ? (
                  <div className="flex items-center justify-center py-8 flex-1">
                    <Spinner message="Chargement de l'aperçu..." />
                  </div>
                ) : previewTemplate ? (
                  <div className="w-full space-y-6 max-h-[600px] overflow-y-auto flex-1">
                <div className="mb-4">
                  <h4 className="font-title text-[18px] text-content mb-2">
                    {previewTemplate.name}
                  </h4>
                  {previewTemplate.description && (
                    <p className="text-sm text-muted-foreground font-content">
                      {previewTemplate.description}
                    </p>
                  )}
                </div>
                
                {/* Preview similaire à /form/[slug] */}
                <div className="space-y-6">
                  {/* Group questions by category */}
                  {(() => {
                    const sortedQuestions = [...previewTemplate.questions].sort((a, b) => a.orderIndex - b.orderIndex);
                    const globalQuestions = sortedQuestions.filter((q) => q.category === "global");
                    const courseQuestions = sortedQuestions.filter((q) => q.category === "course");
                    const instructorQuestions = sortedQuestions.filter((q) => q.category === "instructor");

                    return (
                      <>
                        {/* Global question section */}
                        {globalQuestions.length > 0 && (
                          <div className="bg-white border border-input-normal rounded-[8px] p-6 sm:p-10 flex flex-col gap-[22px]">
                            {globalQuestions.map((question) => (
                              <div key={question.id} className="flex flex-col gap-[22px]">
                                <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                                {question.type === "stars" && (
                                  <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <span key={star} className="text-2xl text-muted-foreground">
                                        ★
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Section "Le cours" */}
                        {courseQuestions.length > 0 && (
                          <div className="bg-white border border-input-normal rounded-[8px] p-6 sm:p-10 flex flex-col gap-[60px]">
                            <div className="flex flex-col gap-[31px]">
                              <h2 className="font-title text-[32px] text-content">Le cours</h2>
                              <p className="text-base font-content text-content">
                                Juste quelques questions sur le <span className="font-bold">cours</span>
                              </p>
                            </div>

                            {courseQuestions.map((question) => (
                              <div key={question.id} className="flex flex-col gap-[22px]">
                                <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                                {question.type === "radio" && question.options && (
                                  <div className="space-y-2">
                                    {question.options.map((option, optIndex) => (
                                      <label
                                        key={optIndex}
                                        className="flex items-center gap-2 text-sm font-content text-content"
                                      >
                                        <input type="radio" name={`preview-${question.id}`} disabled className="w-4 h-4" />
                                        {option}
                                      </label>
                                    ))}
                                  </div>
                                )}
                                {question.type === "checkbox" && question.options && (
                                  <div className="space-y-2">
                                    {question.options.map((option, optIndex) => (
                                      <label
                                        key={optIndex}
                                        className="flex items-center gap-2 text-sm font-content text-content"
                                      >
                                        <input type="checkbox" disabled className="w-4 h-4" />
                                        {option}
                                      </label>
                                    ))}
                                  </div>
                                )}
                                {question.type === "textarea" && (
                                  <textarea
                                    disabled
                                    className="w-full p-2 border border-input-normal rounded-lg text-sm font-content h-[110px]"
                                    placeholder="Votre réponse..."
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Section "Votre intervenant" */}
                        {instructorQuestions.length > 0 && (
                          <div className="bg-white border border-input-normal rounded-[8px] p-6 sm:p-10 flex flex-col gap-[60px]">
                            <div className="flex flex-col gap-[31px]">
                              <h2 className="font-title text-[32px] text-content">Votre intervenant</h2>
                              <p className="text-base font-content text-content w-full lg:w-[492px] whitespace-pre-wrap">
                                Maintenant, quelques questions sur l&apos;intervenant et après on a fini.
                              </p>
                            </div>

                            {instructorQuestions.map((question) => (
                              <div key={question.id} className="flex flex-col gap-[22px]">
                                {question.type === "stars" && (
                                  <>
                                    <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                                    <div className="flex gap-1">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star} className="text-2xl text-muted-foreground">
                                          ★
                                        </span>
                                      ))}
                                    </div>
                                  </>
                                )}
                                {question.type === "radio" && question.options && (
                                  <>
                                    <h3 className="font-title text-[18px] text-content w-full lg:w-[490px] whitespace-pre-wrap">
                                      {question.text}
                                    </h3>
                                    <div className="space-y-2">
                                      {question.options.map((option, optIndex) => (
                                        <label
                                          key={optIndex}
                                          className="flex items-center gap-2 text-sm font-content text-content"
                                        >
                                          <input type="radio" name={`preview-${question.id}`} disabled className="w-4 h-4" />
                                          {option}
                                        </label>
                                      ))}
                                    </div>
                                  </>
                                )}
                                {question.type === "textarea" && (
                                  <>
                                    <h3 className="font-title text-[18px] text-content w-full lg:w-[490px] whitespace-pre-wrap">
                                      {question.text}
                                    </h3>
                                    <textarea
                                      disabled
                                      className="w-full p-2 border border-input-normal rounded-lg text-sm font-content h-[110px]"
                                      placeholder="Votre réponse..."
                                    />
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="relative shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-background border border-input-normal flex items-center justify-center">
                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-bold font-content text-content text-center mt-4">
                  Sélectionner un duo de questionnaires pour le prévisualiser
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end mt-4 lg:mt-auto">
          <CustomButton
            type="button"
            onClick={handleSubmit}
            disabled={!previewPairId}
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

