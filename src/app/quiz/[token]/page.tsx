"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { School, Users, ArrowUpRight } from "lucide-react";
import toast from "react-hot-toast";
import { useQuizByAccessToken } from "@/hooks/quiz/useQuizByAccessToken";
import { useSubmitQuiz } from "@/hooks/quiz";
import { useQuizResponseStatus } from "@/hooks/quiz/useQuizResponseStatus";
import { StarRating } from "@/components/ui/star-rating";
import { RadioGroup } from "@/components/ui/radio-group";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { Textarea } from "@/components/ui/textarea";
import { QuizResponse } from "@/types/quiz";
import images from "@/constants/images";
import CustomButton from "@/components/CustomButton";
import { Spinner } from "@/components/ui";

export default function QuizPublicPage() {
  const params = useParams();
  const router = useRouter();
  const accessToken = params?.token as string;

  const { data: quiz, isLoading, error } = useQuizByAccessToken(accessToken);
  const quizId = quiz?.id || null;
  const { data: responseStatus, isLoading: isLoadingStatus } = useQuizResponseStatus(quizId);
  
  // Redirect if already responded (only check after quiz is loaded)
  React.useEffect(() => {
    if (quiz && responseStatus?.hasResponded && !isLoadingStatus) {
      router.push(`/quiz/${accessToken}/already-responded`);
    }
  }, [quiz, responseStatus, isLoadingStatus, accessToken, router]);

  const submitMutation = useSubmitQuiz({
    onSuccess: () => {
      toast.success("Merci ! Votre réponse a été enregistrée avec succès.");
      setTimeout(() => {
        router.push(`/quiz/${accessToken}/thank-you`);
      }, 1000);
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || "Une erreur est survenue. Veuillez réessayer.";
      
      // Check if it's a duplicate submission error
      if (errorMessage.includes("déjà répondu") || errorMessage.includes("already")) {
        router.push(`/quiz/${accessToken}/already-responded`);
      } else {
        toast.error(errorMessage);
      }
    },
  });

  const [responses, setResponses] = React.useState<Record<string, QuizResponse>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleRatingChange = (questionId: string, value: number) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        valueNumber: value,
      },
    }));
  };

  const handleRadioChange = (questionId: string, value: string) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        valueText: value,
      },
    }));
  };

  const handleCheckboxChange = (questionId: string, values: string[]) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        valueJson: values,
      },
    }));
  };

  const handleTextChange = (questionId: string, value: string) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        valueText: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!quiz || !quiz.template?.questions) return;

    // Vérifier les questions requises
    const requiredQuestions = quiz.template.questions.filter((q) => q.validationRules?.required === true);
    const missingQuestions: string[] = [];
    
    requiredQuestions.forEach((q) => {
      // Essayer de trouver la réponse avec l'ID en string ou number
      const questionIdStr = String(q.id);
      const response = responses[q.id] || responses[questionIdStr] || (typeof q.id === 'number' ? responses[String(q.id)] : null);
      
      if (!response) {
        missingQuestions.push(q.text);
        return;
      }
      
      let isValid = true;
      
      if (q.type === "stars") {
        // Pour les étoiles, vérifier que valueNumber existe et est > 0
        if (response.valueNumber === undefined || response.valueNumber === null || response.valueNumber === 0) {
          isValid = false;
        }
      } else if (q.type === "radio") {
        // Pour les radio, vérifier que valueText existe et n'est pas vide
        if (!response.valueText || response.valueText.trim().length === 0) {
          isValid = false;
        }
      } else if (q.type === "checkbox") {
        // Pour les checkbox, vérifier qu'au moins une option est sélectionnée
        if (!response.valueJson || !Array.isArray(response.valueJson) || response.valueJson.length === 0) {
          isValid = false;
        }
      } else if (q.type === "textarea") {
        // Pour les textarea, vérifier que valueText existe et n'est pas vide (après trim)
        if (!response.valueText || response.valueText.trim().length === 0) {
          isValid = false;
        }
      }
      
      if (!isValid) {
        missingQuestions.push(q.text);
      }
    });

    if (missingQuestions.length > 0) {
      toast.error("Veuillez répondre à toutes les questions obligatoires.");
      return;
    }

    setIsSubmitting(true);
    try {
      const responseArray = Object.values(responses).map((r) => ({
        questionId: typeof r.questionId === "string" ? r.questionId : String(r.questionId),
        valueText: r.valueText,
        valueNumber: r.valueNumber,
        valueJson: r.valueJson,
      }));
      await submitMutation.mutateAsync({
        quizId: quiz.id,
        responses: responseArray,
      });
    } catch (error) {
      console.error("Erreur lors de la soumission:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || isLoadingStatus) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner message="Chargement du formulaire..." />
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-title text-content mb-4">Formulaire introuvable</h1>
          <p className="text-base font-content text-content/80">
            Ce formulaire n'existe pas ou n'est plus disponible.
          </p>
        </div>
      </div>
    );
  }


  const sortedQuestions = [...quiz.template.questions].sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <div className="min-h-screen bg-background py-[100px] px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-[80px] items-start">
          <div className="w-full lg:w-auto flex-shrink-0">
            <div className="flex flex-col gap-[40px] items-start">
              <div className="h-[62px] w-[130px] relative">
                <Image
                  src={images.LogoHeader}
                  alt="Logo IZZZI"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="flex flex-col gap-[30px] items-start">
                <h1 className="font-title text-[32px] text-content leading-tight">
                  {quiz.subject.name}
                </h1>
                <div className="border border-input-normal rounded-[8px] px-5 py-[14px] flex items-center gap-3">
                  <div className="flex items-center gap-[5px]">
                    <School className="w-4 h-4 text-content" />
                    <span className="text-xs font-bold font-content text-content">
                      {quiz.subject.organization?.name || ""}
                    </span>
                  </div>
                  <div className="w-0 h-[22px] border-l border-input-normal" />
                  <div className="flex items-center gap-[5px]">
                    <Users className="w-4 h-4 text-content" />
                    <span className="text-xs font-bold font-content text-content">
                      {quiz.subject.class.name}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-base font-content text-content w-full lg:w-[415px] whitespace-pre-wrap">
                Soit sincère, sinon ça ne sert à rien.
                {"\n\n"}
                C'est grâce à vous retours que nous pouvons améliorer les interventions et coller
                le plus possible à vos attentes.
              </p>
            </div>
          </div>

          <div className="flex-1 w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              {sortedQuestions.map((question, index) => {
                // First question is usually a rating
                if (index === 0 && question.type === "stars") {
                  return (
                    <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                      <div className="flex flex-col gap-[22px]">
                        <h2 className="font-title text-[18px] text-content">
                          {question.text}
                        </h2>
                        <StarRating
                          value={responses[question.id]?.valueNumber || 0}
                          onChange={(value) => handleRatingChange(question.id, value)}
                          maxStars={5}
                        />
                      </div>
                    </div>
                  );
                }

                // Radio question
                if (question.type === "radio" && question.options) {
                  // Transform string array to RadioOption array
                  const radioOptions = question.options.map((option, idx) => ({
                    id: `${question.id}-option-${idx}`,
                    label: option,
                    value: option,
                  }));

                  return (
                    <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                      <div className="flex flex-col gap-[22px]">
                        <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                        <RadioGroup
                          options={radioOptions}
                          value={responses[question.id]?.valueText}
                          onChange={(value) => handleRadioChange(question.id, value)}
                          name={`question-${question.id}`}
                        />
                      </div>
                    </div>
                  );
                }

                // Checkbox question
                if (question.type === "checkbox" && question.options) {
                  const checkboxOptions = question.options.map((option, idx) => ({
                    id: `${question.id}-option-${idx}`,
                    label: option,
                    value: option,
                  }));

                  const currentValues = Array.isArray(responses[question.id]?.valueJson)
                    ? responses[question.id].valueJson
                    : [];

                  return (
                    <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                      <div className="flex flex-col gap-[22px]">
                        <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                        <CheckboxGroup
                          options={checkboxOptions}
                          value={currentValues}
                          onChange={(values) => handleCheckboxChange(question.id, values)}
                          name={`question-${question.id}`}
                        />
                      </div>
                    </div>
                  );
                }

                // Textarea question
                if (question.type === "textarea") {
                  return (
                    <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                      <div className="flex flex-col gap-[22px]">
                        <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                        <Textarea
                          value={responses[question.id]?.valueText || ""}
                          onChange={(e) => handleTextChange(question.id, e.target.value)}
                          placeholder="Votre réponse..."
                          className="h-[110px]"
                        />
                      </div>
                    </div>
                  );
                }

                // Stars question (if not first question)
                if (question.type === "stars") {
                  return (
                    <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                      <div className="flex flex-col gap-[22px]">
                        <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                        <StarRating
                          value={responses[question.id]?.valueNumber || 0}
                          onChange={(value) => handleRatingChange(question.id, value)}
                          maxStars={5}
                        />
                      </div>
                    </div>
                  );
                }

                // Fallback: afficher les questions non reconnues avec un textarea
                return (
                  <div key={question.id} className="bg-white border border-input-normal rounded-[8px] p-10 md:p-20 flex flex-col gap-[60px]">
                    <div className="flex flex-col gap-[22px]">
                      <h3 className="font-title text-[18px] text-content">{question.text}</h3>
                      <Textarea
                        value={responses[question.id]?.valueText || ""}
                        onChange={(e) => handleTextChange(question.id, e.target.value)}
                        placeholder="Votre réponse..."
                        className="h-[110px]"
                      />
                    </div>
                  </div>
                );
              })}

              <CustomButton
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className="bg-[#FFE552] hover:bg-[#FFE552]/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px] w-fit"
              >
                Envoyer
                <ArrowUpRight className="w-4 h-4" />
              </CustomButton>

              <p className="text-xs font-content text-content/60">
                Ce formulaire est diffusé par <span className="font-bold">Izzzi</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

