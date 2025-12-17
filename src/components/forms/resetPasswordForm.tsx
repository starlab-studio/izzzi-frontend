"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Input } from "../ui/input";
import CustomButton from "../CustomButton";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import {
  resetPasswordSchema,
  ResetPasswordFormDataType,
} from "./schemas/resetPasswordSchema";

export interface ResetPasswordFormProps {
  onSubmit: (data: ResetPasswordFormDataType) => void;
  isLoading: boolean;
}

export const ResetPasswordForm = ({
  onSubmit,
  isLoading,
}: ResetPasswordFormProps) => {
  const form = useForm<ResetPasswordFormDataType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <form
      id="reset-password"
      className="w-full flex flex-col justify-center items-center font-content"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password" className="text-sm">
                Nouveau mot de passe
              </FieldLabel>
              <Input
                {...field}
                id="password"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez votre mot de passe"
                autoComplete="password"
                type="password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="confirmPassword" className="text-sm">
                Confirmer le mot de passe
              </FieldLabel>
              <Input
                {...field}
                id="confirmPassword"
                aria-invalid={fieldState.invalid}
                placeholder="Confirmez votre mot de passe"
                autoComplete="password"
                type="password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <CustomButton
        type="submit"
        form="reset-password"
        isLoading={isLoading}
        className="w-full p-6 text-base bg-secondary-dark text-black mt-8 font-content"
      >
        Réinitialiser mon mot de passe
        <ArrowUpRight className="ml-5" />
      </CustomButton>
    </form>
  );
};
