"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import {
  createClassSchema,
  CreateClassFormDataType,
  CreateClassFormInputType,
} from "./schemas/createClassSchema";
import CustomButton from "../CustomButton";

export interface CreateClassFormProps {
  onSubmit: (data: CreateClassFormDataType) => void;
  isLoading: boolean;
  disabled?: boolean;
}

const CreateClassForm = ({ onSubmit, isLoading, disabled = false }: CreateClassFormProps) => {
  const form = useForm<CreateClassFormInputType, unknown, CreateClassFormDataType>({
    resolver: zodResolver(createClassSchema),
    defaultValues: {
      className: "",
      studentCount: "" as unknown as number,
      studentEmails: "",
      description: "",
    },
  });

  return (
    <form
      id="create-class"
      className="w-full flex flex-col justify-center items-center font-content"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="className"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field >
              <FieldLabel htmlFor="className" className="text-sm">
                Nom de la classe
              </FieldLabel>
              <Input
                {...field}
                id="className"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez le nom de la classe"
                autoComplete="off"
                className={cn(
                  fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                )}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} 
                className="text-primary-dark" />
              )}
            </Field>
          )}
        />

        <Controller
          name="studentCount"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="studentCount" className="text-sm">
                Nombre d&apos;étudiants
              </FieldLabel>
              <Input
                {...field}
                id="studentCount"
                type="number"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez le nombre d'étudiants"
                min="1"
                value={String(field.value ?? "")}
                onChange={(e) => {
                  field.onChange(e.target.value as unknown as number);
                }}
                autoComplete="off"
                className={cn(
                  fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                )}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} 
                className="text-primary-dark" />
              )}
            </Field>
          )}
        />

        <Controller
          name="studentEmails"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="studentEmails" className="text-sm">
                Adresses mail des étudiants
              </FieldLabel>
              <Textarea
                {...field}
                id="studentEmails"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez les adresses mails étudiants
                  séparées par un point virgule (;)"
                className={cn(
                  "h-[80px] resize-none",
                  fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                )}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} 
                className="text-primary-dark" />
              )}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="description" className="text-sm">
                Description (facultatif)
              </FieldLabel>
              <Input
                {...field}
                id="description"
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez une description (spé, rythme...)"
                autoComplete="off"
                className={cn(
                  fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                )}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} 
                className="text-primary-dark" />
              )}
            </Field>
          )}
        />
      </FieldGroup>

      <div className="mt-6 flex justify-center md:justify-start w-full">
        <CustomButton
          type="submit"
          form="create-class"
          isLoading={isLoading}
          disabled={disabled || isLoading}
          className="h-14 py-5 px-[26px] rounded-lg text-base bg-secondary-dark text-black hover:brightness-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Créer la classe
          <ArrowUpRight className="h-4 w-4 ml-5" />
        </CustomButton>
      </div>
    </form>
  );
};

export default CreateClassForm;

