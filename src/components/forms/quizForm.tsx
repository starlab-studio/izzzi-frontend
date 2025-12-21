"use client";

import * as React from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Plus, Trash2, X } from "lucide-react";
import { quizFormSchema, QuizFormData } from "./schemas/quizFormSchema";
import { QuestionType } from "@/types/quiz";
import { Field, FieldLabel, FieldGroup, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

export interface QuizFormProps {
  onSubmit: (data: QuizFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  defaultValues?: Partial<QuizFormData>;
}

export function QuizForm({
  onSubmit,
  onCancel,
  isLoading = false,
  defaultValues,
}: QuizFormProps) {
  const form = useForm<QuizFormData>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: defaultValues || {
      title: "",
      type: "after_course",
      questions: [
        {
          text: "Globalement, vous avez trouvé ce cours...",
          type: "rating",
          orderIndex: 1,
          isRequired: true,
          category: "global",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const addQuestion = (type: QuestionType) => {
    append({
      text: "",
      type,
      orderIndex: fields.length + 1,
      isRequired: true,
      category: "course", // Default category
      ...((type === "single_choice" || type === "multiple_choice") && {
        options: [
          { id: "1", label: "", value: "" },
          { id: "2", label: "", value: "" },
        ],
      }),
    });
  };

  const handleSubmit = form.handleSubmit(onSubmit, (errors) => {
    // Scroll to first error
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      const element = document.querySelector(`[name="${firstErrorField}"]`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Basic Info */}
      <FieldGroup>
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-base">Titre du formulaire</FieldLabel>
              <Input
                {...field}
                placeholder="Ex: Formulaire de retour - Webdesign et UI"
                className="px-5 py-[19px]"
                disabled={isLoading}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="type"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-base">Type de formulaire</FieldLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={isLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionner un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="during_course">Pendant le cours</SelectItem>
                  <SelectItem value="after_course">Après le cours</SelectItem>
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Questions */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-[18px] text-content">Questions</h2>
          <div className="flex gap-2 flex-wrap">
            <CustomButton
              type="button"
              onClick={() => addQuestion("rating")}
              variant="outline"
              className="text-sm px-4 py-2 h-auto border-input-normal hover:bg-background"
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Note (étoiles)
            </CustomButton>
            <CustomButton
              type="button"
              onClick={() => addQuestion("single_choice")}
              variant="outline"
              className="text-sm px-4 py-2 h-auto border-input-normal hover:bg-background"
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Choix unique
            </CustomButton>
            <CustomButton
              type="button"
              onClick={() => addQuestion("multiple_choice")}
              variant="outline"
              className="text-sm px-4 py-2 h-auto border-input-normal hover:bg-background"
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Choix multiple
            </CustomButton>
            <CustomButton
              type="button"
              onClick={() => addQuestion("text")}
              variant="outline"
              className="text-sm px-4 py-2 h-auto border-input-normal hover:bg-background"
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Texte libre
            </CustomButton>
          </div>
        </div>

        {fields.map((field, index) => {
          const question = form.watch(`questions.${index}`);
          const questionType = question?.type;

          return (
            <div
              key={field.id}
              className="bg-white border border-input-normal rounded-[8px] p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 flex flex-col gap-4">
                  <Controller
                    name={`questions.${index}.text`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel className="text-sm">
                          Question {index + 1}
                        </FieldLabel>
                        <Input
                          {...field}
                          placeholder="Texte de la question"
                          className="px-5 py-[19px]"
                          disabled={isLoading}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />

                  {(questionType === "single_choice" || questionType === "multiple_choice") && (
                    <div className="flex flex-col gap-3">
                      <Controller
                        name={`questions.${index}.options`}
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel className="text-sm text-content/80">
                              Options {questionType === "single_choice" ? "(choix unique)" : "(choix multiple)"}
                            </FieldLabel>
                            {field.value?.map((option, optIndex) => (
                              <div key={option.id} className="flex gap-2 items-start">
                                <div className="flex-1">
                                  <Input
                                    value={option.label}
                                    onChange={(e) => {
                                      const newOptions = [...(field.value || [])];
                                      newOptions[optIndex] = {
                                        ...option,
                                        label: e.target.value,
                                        value: e.target.value.toLowerCase().replace(/\s+/g, "_"),
                                      };
                                      field.onChange(newOptions);
                                    }}
                                    onBlur={field.onBlur}
                                    placeholder={`Option ${optIndex + 1}`}
                                    className={cn(
                                      "px-5 py-[19px] w-full",
                                      fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                                    )}
                                    disabled={isLoading}
                                  />
                                </div>
                                {field.value && field.value.length > 2 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newOptions = field.value?.filter(
                                        (_, i) => i !== optIndex
                                      );
                                      field.onChange(newOptions || []);
                                    }}
                                    className={cn(
                                      "shrink-0 w-10 h-10 rounded-[8px] border border-input-normal",
                                      "flex items-center justify-center",
                                      "text-content/60 hover:text-content hover:bg-background",
                                      "transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    )}
                                    disabled={isLoading}
                                    title="Supprimer cette option"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            ))}
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                            )}
                            <CustomButton
                              type="button"
                              onClick={() => {
                                const newOptions = [
                                  ...(field.value || []),
                                  {
                                    id: `option-${(field.value?.length || 0) + 1}`,
                                    label: "",
                                    value: "",
                                  },
                                ];
                                field.onChange(newOptions);
                              }}
                              variant="outline"
                              className="text-sm px-4 py-2 h-auto w-fit border-input-normal hover:bg-background"
                              disabled={isLoading}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Ajouter une option
                            </CustomButton>
                          </Field>
                        )}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-6">
                    <Controller
                      name={`questions.${index}.category`}
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} className="flex-1">
                          <FieldLabel className="text-sm">Catégorie</FieldLabel>
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                            disabled={isLoading}
                          >
                            <SelectTrigger className="px-5 py-[19px]">
                              <SelectValue placeholder="Sélectionner une catégorie" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="global">Global</SelectItem>
                              <SelectItem value="course">Le cours</SelectItem>
                              <SelectItem value="instructor">L'intervenant</SelectItem>
                            </SelectContent>
                          </Select>
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name={`questions.${index}.isRequired`}
                      control={form.control}
                      render={({ field }) => (
                        <div className="flex items-center pt-6">
                          <Checkbox
                            checked={field.value}
                            onChange={field.onChange}
                            label="Question obligatoire"
                            disabled={isLoading}
                          />
                        </div>
                      )}
                    />
                  </div>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className={cn(
                      "shrink-0 w-10 h-10 rounded-[8px] border border-input-normal",
                      "flex items-center justify-center",
                      "text-content/60 hover:text-content hover:bg-background",
                      "transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    )}
                    disabled={isLoading}
                    title="Supprimer cette question"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {onCancel && (
        <div className="flex gap-4 justify-end pt-4 border-t border-input-normal">
          <CustomButton
            type="button"
            onClick={onCancel}
            variant="outline"
            className="px-[26px] py-4 h-auto border-input-normal hover:bg-background"
            disabled={isLoading}
          >
            <X className="w-4 h-4" />
            Annuler
          </CustomButton>
          <CustomButton
            type="submit"
            isLoading={isLoading}
            className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
          >
            Créer le formulaire
            <ArrowUpRight className="w-4 h-4" />
          </CustomButton>
        </div>
      )}
    </form>
  );
}

