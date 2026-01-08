"use client";

import { ClassSubjectDetails } from "@/types/class";
import { Button } from "@/components/ui/button";
import { Clock, Check, Download, MoveUpRight } from "lucide-react";
import { useState } from "react";

interface ArchivedSubjectRowProps {
  subject: ClassSubjectDetails;
  onCopyLink: (link: string) => void;
  onDownloadQR: (quizId: string) => void;
  onViewFeedback: (subjectId: string, momentId: string) => void;
  onViewQuizStatistics?: (quizId: string) => void;
}

export function ArchivedSubjectRow({
  subject,
  onCopyLink,
  onDownloadQR,
  onViewFeedback,
  onViewQuizStatistics,
}: ArchivedSubjectRowProps) {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopyLink = async (link: string, momentId: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(momentId);
      onCopyLink(link);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const hasQuizzes = subject.quizzes && subject.quizzes.length > 0;
  const hasFeedbackMoments = subject.feedbackMoments && subject.feedbackMoments.length > 0;
  const quizzes = subject.quizzes || [];
  const quizzesCount = quizzes.length;

  if (!hasQuizzes && !hasFeedbackMoments) {
    return (
      <tr className="border-b border-input-normal">
        <td className="px-6 py-4 align-middle w-[220px]">
          <div className="flex flex-col gap-2">
            <div className="flex items-end gap-2">
              <p className="font-content text-sm text-content">{subject.name}</p>
              <p className="font-semibold text-[10px] text-content">
                {subject.instructorName || "-"}
              </p>
            </div>
            <div className="flex items-center gap-1 font-content text-[10px] text-content">
              <span>{subject.firstCourseDate ? formatDate(subject.firstCourseDate) : "-"}</span>
              <span>-</span>
              <span>{subject.lastCourseDate ? formatDate(subject.lastCourseDate) : "-"}</span>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 align-middle text-center" colSpan={3}>
          <p className="text-sm text-muted-foreground font-content">Pas de formulaire</p>
        </td>
      </tr>
    );
  }

  if (hasQuizzes) {
    return (
      <>
        {quizzes.map((quiz, index) => (
          <tr 
            key={quiz.id} 
            className={index === quizzesCount - 1 ? "border-b border-input-normal" : ""}
          >
            {index === 0 && (
              <td className="px-6 py-4 align-middle w-[220px]" rowSpan={quizzesCount}>
                <div className="flex flex-col gap-2">
                  <div className="flex items-end gap-2">
                    <p className="font-content text-sm text-content">{subject.name}</p>
                    <p className="font-semibold text-[10px] text-content">
                      {subject.instructorName || "-"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 font-content text-[10px] text-content">
                    <span>{subject.firstCourseDate ? formatDate(subject.firstCourseDate) : "-"}</span>
                    <span>-</span>
                    <span>{subject.lastCourseDate ? formatDate(subject.lastCourseDate) : "-"}</span>
                  </div>
                </div>
              </td>
            )}

            <td className="px-6 py-4 align-middle" colSpan={3}>
              <div className="border border-input-normal bg-background rounded-lg px-5 py-3.5 flex items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 min-w-[130px]">
                    {quiz.type === "during_course" ? (
                      <Clock className="w-4 h-4 text-content flex-shrink-0" />
                    ) : (
                      <Check className="w-3.5 h-3.5 text-content flex-shrink-0" />
                    )}
                    <div className="flex flex-col gap-0.5">
                      <p className="font-bold text-xs text-content leading-tight">
                        {quiz.type === "during_course" ? "Pendant le cours" : "Fin du cours"}
                      </p>
                      {quiz.type === "after_course" && (
                        <p className="font-content text-[9px] text-content">(automatique)</p>
                      )}
                    </div>
                  </div>

                  {quiz.publicUrl && (
                    <Button
                      onClick={() => handleCopyLink(quiz.publicUrl!, quiz.id)}
                      variant="outline"
                      className="bg-white border-input-default hover:bg-gray-50 text-content font-content text-sm px-4 py-2.5 h-auto rounded-lg flex items-center gap-3"
                    >
                      {copiedLink === quiz.id ? "Copié !" : "Copier le lien"}
                      <MoveUpRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <button
                  onClick={() => onDownloadQR(quiz.id)}
                  disabled={!quiz.qrCodeUrl}
                  className={`flex items-center gap-2 text-content font-content text-xs underline hover:no-underline whitespace-nowrap ${
                    !quiz.qrCodeUrl ? "opacity-30 cursor-not-allowed" : ""
                  }`}
                >
                  Télécharger le QR code
                  <Download className="w-3.5 h-3.5" />
                </button>

                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-col gap-0.5">
                    <button
                      onClick={() => {
                        if (onViewQuizStatistics) {
                          onViewQuizStatistics(quiz.id);
                        } else {
                          onViewFeedback(subject.id, quiz.id);
                        }
                      }}
                      className="text-content font-content text-xs underline hover:no-underline whitespace-nowrap text-left"
                    >
                      Voir les retours{" "}
                      {quiz.totalStudents !== undefined
                        ? `(${quiz.responseCount || 0}/${quiz.totalStudents})`
                        : quiz.responseCount !== undefined
                        ? `(${quiz.responseCount})`
                        : ""}
                    </button>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        ))}
      </>
    );
  }

  // Fallback to feedbackMoments for backward compatibilit
  const momentsCount = subject.feedbackMoments!.length;
  return (
    <>
      {subject.feedbackMoments!.map((moment, index) => (
        <tr 
          key={moment.id} 
          className={index === momentsCount - 1 ? "border-b border-input-normal" : ""}
        >
          {index === 0 && (
            <td className="px-6 py-4 align-middle w-[220px]" rowSpan={momentsCount}>
              <div className="flex flex-col gap-2">
                <div className="flex items-end gap-2">
                  <p className="font-content text-sm text-content">{subject.name}</p>
                  <p className="font-semibold text-[10px] text-content">
                    {subject.instructorName || "-"}
                  </p>
                </div>
                <div className="flex items-center gap-1 font-content text-[10px] text-content">
                  <span>{subject.firstCourseDate ? formatDate(subject.firstCourseDate) : "-"}</span>
                  <span>-</span>
                  <span>{subject.lastCourseDate ? formatDate(subject.lastCourseDate) : "-"}</span>
                </div>
              </div>
            </td>
          )}

          <td className="px-6 py-4 align-middle" colSpan={3}>
            <div className="border border-input-normal bg-background rounded-lg px-5 py-3.5 flex items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 min-w-[130px]">
                  {moment.icon === "clock" ? (
                    <Clock className="w-4 h-4 text-content flex-shrink-0" />
                  ) : (
                    <Check className="w-3.5 h-3.5 text-content flex-shrink-0" />
                  )}
                  <div className="flex flex-col gap-0.5">
                    <p className="font-bold text-xs text-content leading-tight">
                      {moment.type === "during" ? "Pendant le cours" : "Fin du cours"}
                    </p>
                    {moment.type === "end" && (
                      <p className="font-content text-[9px] text-content">(automatique)</p>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => handleCopyLink(moment.formLink, moment.id)}
                  variant="outline"
                  className="bg-white border-input-default hover:bg-gray-50 text-content font-content text-sm px-4 py-2.5 h-auto rounded-lg flex items-center gap-3"
                >
                  {copiedLink === moment.id ? "Copié !" : "Copier le lien"}
                  <MoveUpRight className="w-4 h-4" />
                </Button>
              </div>

              <button
                onClick={() => moment.qrCodeUrl && onDownloadQR(moment.qrCodeUrl)}
                className="flex items-center gap-2 text-content font-content text-xs underline hover:no-underline whitespace-nowrap"
              >
                Télécharger le QR code
                <Download className="w-3.5 h-3.5" />
              </button>

              <div className="flex flex-col gap-2.5">
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => onViewFeedback(subject.id, moment.id)}
                    className="text-content font-content text-xs underline hover:no-underline whitespace-nowrap text-left"
                  >
                    Voir les retours ({moment.feedbackStats.received}/{moment.feedbackStats.total})
                  </button>
                  {moment.feedbackStats.visible !== undefined && moment.feedbackStats.hidden !== undefined && (
                    <p className="text-[9px] text-content leading-tight max-w-[140px]">
                      {moment.feedbackStats.hidden > 0 ? (
                        <>
                          <span className="font-semibold">{moment.feedbackStats.visible} retours visibles : </span>
                          retours suivants masqués (plan gratuit).
                        </>
                      ) : (
                        "(Tous les retours sont anonymes sur le plan gratuit)"
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

