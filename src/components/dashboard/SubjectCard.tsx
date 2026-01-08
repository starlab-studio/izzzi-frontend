"use client";

import * as React from "react";
import {
  AlertTriangle,
  Heart,
  FileText,
  RotateCcw,
  MoveUpRight,
} from "lucide-react";
import { FeedbackSubject } from "@/types/feedback";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";
import { useSubscriptionFeatures } from "@/hooks/subscription/useSubscriptionFeatures";
import { getTrialInfo } from "@/utils/subscription.utils";

interface SubjectCardProps {
  subject: FeedbackSubject;
  onViewFeedback: (subjectId: string) => void;
  onRemindStudents: (subjectId: string) => void;
  onViewAllAlerts: (subjectId: string) => void;
  onViewMore: (subjectId: string) => void;
  onGenerateSummary: (subjectId: string, formType?: string) => void;
}

export function SubjectCard({
  subject,
  onViewFeedback,
  onRemindStudents,
  onViewAllAlerts,
  onViewMore,
  onGenerateSummary,
}: SubjectCardProps) {
  const subscriptionFeatures = useSubscriptionFeatures();
  const trialInfo = getTrialInfo(subscriptionFeatures);
  const isGenerateDisabled = subject.feedbackCount < 5;

  return (
    <div className="bg-white rounded-lg p-[30px] flex flex-col lg:flex-row gap-8 relative min-h-[373px]">
      <div className="flex-1 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="font-title text-[18px] text-content leading-normal">
              {subject.name}
            </h3>
            <div className="flex items-center gap-2">
              <p className="font-bold text-sm text-content">
                {subject.className}
              </p>
              {/* <div className="w-px h-[9px] bg-input-normal rotate-90" /> */}
              <span className="text-border">|</span>
              <p className="text-sm font-content text-content">
                {subject.teacher}
              </p>
            </div>
          </div>

          {subject.formType && (
            <div
              className={cn(
                "border border-solid px-4 py-3 rounded-lg flex items-center justify-center self-start",
                subject.formType === "end"
                  ? "bg-[rgba(21,50,120,0.2)] border-[#153278]"
                  : "bg-primary-light/20 border-primary-light"
              )}
            >
              <p className="font-semibold text-[10px] text-content uppercase">
                {subject.formType === "end"
                  ? "Formulaire fin de cours"
                  : "Formulaire pendant le cours"}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {subject.alertsCount > 0 && (
            <>
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[10px] text-content">
                  {subject.alertsCount} Alertes disponibles
                </p>
                <button
                  onClick={() => onViewAllAlerts(subject.id)}
                  className="text-[12px] font-content text-content underline hover:no-underline"
                >
                  Voir toutes les alertes
                </button>
              </div>

              {subject.alerts.length > 0 && (
                <div
                  className={cn(
                    "rounded-lg p-3.5 flex flex-col gap-2 relative",
                    subject.alerts[0].type === "negative"
                      ? "bg-primary-dark"
                      : "bg-tertiary"
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <div
                      className={cn(
                        "p-1 rounded flex items-center justify-center",
                        subject.alerts[0].type === "negative"
                          ? "bg-primary-dark"
                          : "bg-tertiary"
                      )}
                    >
                      {subject.alerts[0].type === "negative" ? (
                        <AlertTriangle className="w-4 h-4 text-white" />
                      ) : (
                        <Heart className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <p className="font-semibold text-[10px] text-white">
                      Alerte
                    </p>
                  </div>
                  <p className="text-[12px] font-content text-white leading-normal">
                    {subject.alerts[0].content}
                  </p>
                  <div className="absolute right-2.5 top-2.5 bg-white px-2 py-1.5 rounded-2xl">
                    <p
                      className={cn(
                        "font-semibold text-[10px]",
                        subject.alerts[0].type === "negative"
                          ? "text-primary-dark"
                          : "text-tertiary"
                      )}
                    >
                      {subject.alerts[0].number}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-content" />
              <p className="font-semibold text-[10px] text-content">
                Synthèse des retours
              </p>
              {subject.summaryMetadata?.isStale && (
                <div className="bg-orange-100 px-2 py-1 rounded">
                  <p className="font-semibold text-[10px] text-orange-600">
                    Données mises à jour
                  </p>
                </div>
              )}
            </div>

            {!subject.summaryMetadata?.hasSummary ? (
              <CustomButton
                onClick={() =>
                  onGenerateSummary(
                    subject.subjectId || subject.id,
                    subject.formType
                  )
                }
                disabled={isGenerateDisabled}
                className="bg-primary-light hover:bg-primary-light/90 font-content text-sm px-4 py-2 h-auto flex items-center gap-2 w-fit disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Générer un rapport
                <FileText className="w-4 h-4" />
              </CustomButton>
            ) : (
              <>
                <p className="text-sm font-content text-content leading-normal">
                  {subject.summary}
                </p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => onViewMore(subject.id)}
                    className="text-[12px] font-content text-content underline hover:no-underline text-left w-fit"
                  >
                    Voir plus
                  </button>
                  {subject.summaryMetadata?.isStale && (
                    <button
                      onClick={() =>
                        onGenerateSummary(
                          subject.subjectId || subject.id,
                          subject.formType
                        )
                      }
                      disabled={isGenerateDisabled}
                      className="text-[12px] font-content text-primary underline hover:no-underline text-left w-fit flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Régénérer
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[246px] flex flex-col justify-between gap-6">
        <div className="flex items-start gap-3">
          <div className="bg-secondary-light flex items-center gap-[22px] pl-[18px] pr-3 py-2.5 rounded-[23px]">
            <p className="font-semibold text-[10px] text-content">Retours</p>
            <div className="bg-secondary-dark flex items-center justify-center px-2 py-1.5 rounded-[17px]">
              <p className="font-semibold text-[10px] text-content">
                {subject.feedbackCount}
              </p>
            </div>
          </div>
          <div className="bg-secondary-light flex items-center gap-[22px] pl-[18px] pr-3 py-2.5 rounded-[23px]">
            <p className="font-semibold text-[10px] text-content">Score</p>
            <div className="bg-secondary-dark flex items-center justify-center px-2 py-1.5 rounded-[17px]">
              <p className="font-semibold text-[10px] text-content">
                {subject.score.toFixed(1)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center lg:items-end gap-6">
          <div className="flex flex-col gap-4 items-center lg:items-end">
            <p className="text-[10px] font-content text-content text-center lg:text-right max-w-[216px]">
              {trialInfo}
            </p>
            <CustomButton
              onClick={() => onViewFeedback(subject.id)}
              className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
            >
              Voir les retours
              <MoveUpRight className="w-4 h-4" />
            </CustomButton>
          </div>
          <button
            onClick={() => onRemindStudents(subject.id)}
            className="flex items-center gap-2.5 text-base font-content text-content hover:opacity-70 transition-opacity"
          >
            Relancer les étudiants
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
