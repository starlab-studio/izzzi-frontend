"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MoveUpLeft, Plus, Trash2 } from "lucide-react";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { Field, FieldLabel, FieldGroup, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CustomButton from "@/components/CustomButton";
import { useCreateQuizTemplatePair } from "@/hooks/quiz";
import { cn } from "@/lib/utils";

// Schema pour une question
const questionSchema = z.object({
  text: z.string().min(1, "Le texte de la question est requis"),
  type: z.enum(["stars", "radio", "checkbox", "textarea"]),
  category: z.enum(["global", "course", "instructor"]),
  options: z.array(z.string()).optional(),
  orderIndex: z.number(),
});

// Schema pour le formulaire complet
const pairFormSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  duringCourseQuestions: z.array(questionSchema).min(1, "Au moins une question est requise pour le formulaire pendant le cours"),
  afterCourseQuestions: z.array(questionSchema).min(1, "Au moins une question est requise pour le formulaire après le cours"),
});

type PairFormData = z.infer<typeof pairFormSchema>;

const QUESTION_TYPES = [
  { value: "stars", label: "Notation (étoiles)" },
  { value: "radio", label: "Choix unique" },
  { value: "checkbox", label: "Choix multiples" },
  { value: "textarea", label: "Réponse ouverte" },
] as const;

const CATEGORIES = [
  { value: "global", label: "Global" },
  { value: "course", label: "Le cours" },
  { value: "instructor", label: "L'intervenant" },
] as const;

export default function CreateQuizTemplatePairPage() {
  const router = useRouter();
  const createPairMutation = useCreateQuizTemplatePair();

  const form = useForm<PairFormData>({
    resolver: zodResolver(pairFormSchema),
    defaultValues: {
      name: "",
      description: "",
      duringCourseQuestions: [
        {
          text: "Globalement, vous avez trouvé ce cours...",
          type: "stars",
          category: "global",
          orderIndex: 1,
        },
      ],
      afterCourseQuestions: [
        {
          text: "Globalement, vous avez trouvé ce cours...",
          type: "stars",
          category: "global",
          orderIndex: 1,
        },
      ],
    },
  });

  const duringCourseFields = useFieldArray({
    control: form.control,
    name: "duringCourseQuestions",
  });

  const afterCourseFields = useFieldArray({
    control: form.control,
    name: "afterCourseQuestions",
  });

  const handleBack = () => {
    router.back();
  };

  const addQuestion = (
    type: "stars" | "radio" | "checkbox" | "textarea",
    fields: any
  ) => {
    const currentLength = fields.fields.length;
    fields.append({
      text: "",
      type,
      category: "course",
      orderIndex: currentLength + 1,
      ...(type === "radio" || type === "checkbox" ? { options: ["Option 1", "Option 2"] } : {}),
    });
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await createPairMutation.mutateAsync({
        name: data.name,
        description: data.description,
        duringCourseTemplate: {
          name: `${data.name} - Pendant le cours`,
          description: data.description,
          questions: data.duringCourseQuestions.map((q, index) => ({
            text: q.text,
            type: q.type,
            category: q.category,
            orderIndex: index + 1,
            ...(q.options && q.options.length > 0 ? { options: q.options } : {}),
          })),
        },
        afterCourseTemplate: {
          name: `${data.name} - À la fin du cours`,
          description: data.description,
          questions: data.afterCourseQuestions.map((q, index) => ({
            text: q.text,
            type: q.type,
            category: q.category,
            orderIndex: index + 1,
            ...(q.options && q.options.length > 0 ? { options: q.options } : {}),
          })),
        },
      });
      router.back();
    } catch (error) {
      console.error("Erreur lors de la création de la paire:", error);
    }
  });

  const renderQuestionFields = (
    fieldArray: any,
    prefix: "duringCourseQuestions" | "afterCourseQuestions"
  ) => {
    return (
      <div className="flex flex-col gap-6">
        {fieldArray.fields.map((field: any, index: number) => {
          const questionType = form.watch(`${prefix}.${index}.type`);
          const needsOptions = questionType === "radio" || questionType === "checkbox";

          return (
            <div key={field.id} className="bg-gray-50 border border-input-normal rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-content text-sm text-content/70">
                  Question {index + 1}
                </span>
                {fieldArray.fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => fieldArray.remove(index)}
                    className="text-content/50 hover:text-content transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {/* Question text */}
                <Controller
                  name={`${prefix}.${index}.text`}
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Texte de la question</FieldLabel>
                      <Input
                        {...field}
                        placeholder="Ex: Quel est votre avis sur ce cours ?"
                        disabled={createPairMutation.isPending}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  {/* Question type */}
                  <Controller
                    name={`${prefix}.${index}.type`}
                    control={form.control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel>Type</FieldLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={createPairMutation.isPending}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {QUESTION_TYPES.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    )}
                  />

                  {/* Category */}
                  <Controller
                    name={`${prefix}.${index}.category`}
                    control={form.control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel>Catégorie</FieldLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={createPairMutation.isPending}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CATEGORIES.map((cat) => (
                              <SelectItem key={cat.value} value={cat.value}>
                                {cat.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    )}
                  />
                </div>

                {/* Options for radio/checkbox */}
                {needsOptions && (
                  <Controller
                    name={`${prefix}.${index}.options`}
                    control={form.control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel>Options (séparées par des virgules)</FieldLabel>
                        <Input
                          value={field.value?.join(", ") || ""}
                          onChange={(e) => {
                            const options = e.target.value
                              .split(",")
                              .map((opt) => opt.trim())
                              .filter((opt) => opt);
                            field.onChange(options);
                          }}
                          placeholder="Ex: Option 1, Option 2, Option 3"
                          disabled={createPairMutation.isPending}
                        />
                      </Field>
                    )}
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Add question buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUESTION_TYPES.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => addQuestion(type.value as any, fieldArray)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-input-normal rounded-lg hover:bg-gray-50 transition-colors"
              disabled={createPairMutation.isPending}
            >
              <Plus className="w-4 h-4" />
              <span className="font-content text-sm">{type.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div className="min-h-screen bg-background">
        <div className="flex items-center gap-[13px] mb-[24px]">
          <button
            onClick={handleBack}
            className="flex items-center gap-3 group w-fit"
            disabled={createPairMutation.isPending}
          >
            <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-background transition-colors border border-input-normal">
              <MoveUpLeft className="w-4 h-4 text-content" />
            </div>
            <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
              Retour
            </span>
          </button>
        </div>

        <div className="bg-white border border-input-normal rounded-[8px] p-6 sm:p-12">
          <h1 className="font-title text-2xl sm:text-[32px] text-content mb-2">
            Créer une paire de formulaires
          </h1>
          <p className="font-content text-sm text-content/70 mb-8">
            Créez simultanément un formulaire pour pendant le cours et un pour à la fin du cours
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* Informations générales */}
            <div className="bg-gray-50 border border-input-normal rounded-lg p-6">
              <h2 className="font-title text-lg text-content mb-4">
                Informations générales
              </h2>
              <div className="flex flex-col gap-4">
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Nom de la paire *</FieldLabel>
                      <Input
                        {...field}
                        placeholder="Ex: Webdesign et UI"
                        disabled={createPairMutation.isPending}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />

                <Controller
                  name="description"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel>Description (optionnel)</FieldLabel>
                      <Textarea
                        {...field}
                        placeholder="Description de cette paire de formulaires..."
                        rows={3}
                        disabled={createPairMutation.isPending}
                      />
                    </Field>
                  )}
                />
              </div>
            </div>

            {/* Formulaire pendant le cours */}
            <div className="border border-input-normal rounded-lg p-6">
              <h2 className="font-title text-lg text-content mb-1">
                Formulaire pendant le cours
              </h2>
              <p className="font-content text-sm text-content/70 mb-6">
                Questions à poser pendant le cours
              </p>
              {renderQuestionFields(duringCourseFields, "duringCourseQuestions")}
            </div>

            {/* Formulaire après le cours */}
            <div className="border border-input-normal rounded-lg p-6">
              <h2 className="font-title text-lg text-content mb-1">
                Formulaire à la fin du cours
              </h2>
              <p className="font-content text-sm text-content/70 mb-6">
                Questions à poser à la fin du cours
              </p>
              {renderQuestionFields(afterCourseFields, "afterCourseQuestions")}
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row gap-4 justify-end">
              <CustomButton
                type="button"
                onClick={handleBack}
                variant="outline"
                disabled={createPairMutation.isPending}
              >
                Annuler
              </CustomButton>
              <CustomButton
                type="submit"
                disabled={createPairMutation.isPending}
                isLoading={createPairMutation.isPending}
              >
                Créer la paire
              </CustomButton>
            </div>
          </form>
        </div>
      </div>
    </RoleGuard>
  );
}

