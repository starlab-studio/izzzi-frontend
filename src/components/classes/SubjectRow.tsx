"use client";

import { ClassSubjectDetails } from "@/types/class";
import { Button } from "@/components/ui/button";
import { Clock, Check, Pencil, Trash2, Download, RotateCcw, Copy, ChevronRight, MoveUpRight, Send } from "lucide-react";
import { useState } from "react";

interface SubjectRowProps {
  subject: ClassSubjectDetails;
  plan: "izzzi" | "super-izzzi";
  onChooseForm: (subjectId: string) => void;
  onModifyForm: (subjectId: string) => void;
  onCopyLink: (quizId: string) => void;
  onDownloadQR: (quizId: string) => void;
  onSendQuiz: (quizId: string) => void;
  onRemindQuiz: (quizId: string) => void;
  onViewFeedback: (subjectId: string, momentId: string) => void;
  onViewQuizStatistics?: (quizId: string) => void;
  onEditSubject: (subjectId: string) => void;
  onDeleteSubject: (subjectId: string) => void;
}

export function SubjectRow({
  subject,
  plan,
  onChooseForm,
  onModifyForm,
  onCopyLink,
  onDownloadQR,
  onSendQuiz,
  onRemindQuiz,
  onViewFeedback,
  onViewQuizStatistics,
  onEditSubject,
  onDeleteSubject,
}: SubjectRowProps) {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopyLink = async (quizId: string, momentId: string) => {
    try {
      onCopyLink(quizId);
      setCopiedLink(momentId);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Check if subject has quizzes assigned
  const hasQuizzes = subject.quizzes && subject.quizzes.length > 0;
  
  if (!hasQuizzes) {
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
        <td className="px-6 py-4 align-top" colSpan={2}>
          <Button
            onClick={() => onChooseForm(subject.id)}
            className="bg-primary-light hover:bg-primary-light/90 text-content font-content text-sm px-4 py-3 h-auto rounded-lg flex items-center gap-4"
          >
            Choisir le type de formulaire
            <MoveUpRight className="w-4 h-4" />
          </Button>
        </td>
        <td className="px-6 py-4 align-top">
        </td>
        <td className="px-6 py-4 align-middle text-center">
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => onEditSubject(subject.id)}
              className="hover:opacity-70 transition-opacity"
              title="Modifier"
            >
              <Pencil className="w-4 h-4 text-content" />
            </button>
            <button
              onClick={() => onDeleteSubject(subject.id)}
              className="hover:opacity-70 transition-opacity"
              title="Supprimer"
            >
              <Trash2 className="w-4 h-4 text-content" />
            </button>
          </div>
        </td>
      </tr>
    );
  }

  const quizzesCount = subject.quizzes!.length;

  return (
    <>
      {subject.quizzes!.map((quiz, index) => (
        <tr 
          key={quiz.id} 
          className={index === quizzesCount - 1 ? "border-b border-input-normal" : ""}
        >
          {index === 0 && (
            <td className="px-6 py-4 align-middle w-[220px]" rowSpan={quizzesCount}>
              <div className="flex flex-col gap-4">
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

                <div className="flex flex-col gap-1.5">
                  <Button
                    onClick={() => onModifyForm(subject.id)}
                    className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm px-4 py-3 h-auto rounded-lg flex items-center gap-4"
                  >
                    Modifier le formulaire
                    <MoveUpRight className="w-4 h-4" />
                  </Button>
                  <p className="font-content text-[10px] text-content leading-tight">
                    Le formulaire sélectionné s&apos;applique à tous les moments d&apos;évaluation de cette matière.
                  </p>
                </div>
              </div>
            </td>
          )}

          <td className="px-6 py-4 align-middle" colSpan={3}>
            <div className="bg-white border border-input-normal rounded-lg px-5 py-3.5 flex items-center justify-between gap-6">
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

                <Button
                  onClick={() => {
                    handleCopyLink(quiz.id, quiz.id);
                  }}
                  variant="outline"
                  className="bg-white border-input-default hover:bg-gray-50 text-content font-content text-sm px-4 py-2.5 h-auto rounded-lg flex items-center gap-3"
                >
                  {copiedLink === quiz.id ? "Copié !" : "Copier le lien"}
                  <MoveUpRight className="w-4 h-4" />
                </Button>
              </div>

              <button
                onClick={() => {
                  onDownloadQR(quiz.id);
                }}
                disabled={!quiz.qrCodeUrl}
                className={`flex items-center gap-2 text-content font-content text-xs underline hover:no-underline whitespace-nowrap ${
                  !quiz.qrCodeUrl ? "opacity-30 cursor-not-allowed" : ""
                }`}
              >
                Télécharger le QR code
                <Download className="w-3.5 h-3.5" />
              </button>

              <div className="flex flex-col gap-2.5">
                {quiz.hasBeenSent ? (
                  <button
                    onClick={() => {
                      onRemindQuiz(quiz.id);
                    }}
                    className="flex items-center gap-2 text-content font-content text-xs underline hover:no-underline"
                  >
                    Relancer les étudiants
                    {quiz.toRemindCount !== undefined && quiz.totalStudents !== undefined && (
                      <span>({quiz.toRemindCount}/{quiz.totalStudents})</span>
                    )}
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onSendQuiz(quiz.id);
                    }}
                    className="flex items-center gap-2 text-content font-content text-xs underline hover:no-underline"
                  >
                    Envoyer aux étudiants
                    {quiz.newStudentsCount !== undefined && quiz.newStudentsCount > 0 && (
                      <span>({quiz.newStudentsCount})</span>
                    )}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                )}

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
                      : `(${quiz.responseCount || 0})`}
                  </button>
                </div>
              </div>
            </div>
          </td>

          {index === 0 && (
            <td className="px-6 py-4 align-middle text-center" rowSpan={quizzesCount}>
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={() => onEditSubject(subject.id)}
                  className="hover:opacity-70 transition-opacity"
                  title="Modifier"
                >
                  <Pencil className="w-4 h-4 text-content" />
                </button>
                <button
                  onClick={() => onDeleteSubject(subject.id)}
                  className="hover:opacity-70 transition-opacity"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4 text-content" />
                </button>
              </div>
            </td>
          )}
        </tr>
      ))}
    </>
  );
}
