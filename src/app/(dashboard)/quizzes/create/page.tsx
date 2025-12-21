"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft } from "lucide-react";
import { useCreateQuiz } from "@/hooks/quiz";
import { QuizForm } from "@/components/forms/quizForm";
import { QuizFormData } from "@/components/forms/schemas/quizFormSchema";
import { RoleGuard } from "@/components/auth/RoleGuard";

export default function CreateQuizPage() {
  const router = useRouter();
  const createQuizMutation = useCreateQuiz();

  const handleBack = () => {
    router.back();
  };

  const handleSubmit = async (data: QuizFormData) => {
    try {
      await createQuizMutation.mutateAsync(data);
      router.back();
    } catch (error) {
      console.error("Erreur lors de la création du quiz:", error);
    }
  };

  return (
    <RoleGuard allowedRoles={['admin', 'learning_manager']}>
      <div className="min-h-screen bg-background">
        <div className="flex items-center gap-[13px] mb-[24px]">
          <button
            onClick={handleBack}
            className="flex items-center gap-3 group w-fit"
          >
            <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-background transition-colors border border-input-normal">
              <MoveUpLeft className="w-4 h-4 text-content" />
            </div>
            <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
              Retour
            </span>
          </button>
        </div>

        <div className="bg-white border border-input-normal rounded-[8px] p-12">
          <h1 className="font-title text-[32px] text-content mb-8">
            Créer un formulaire
          </h1>

          <QuizForm
            onSubmit={handleSubmit}
            onCancel={handleBack}
            isLoading={createQuizMutation.isPending}
          />
        </div>
      </div>
    </RoleGuard>
  );
}

