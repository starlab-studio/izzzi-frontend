"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Input } from "../ui/input";
import CustomButton from "../CustomButton";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import {
  forgotPasswordSchema,
  ForgotPasswordFormDataType,
} from "./schemas/forgotPasswordSchema";

export interface ForgotPasswordFormProps {
  onSubmit: (data: ForgotPasswordFormDataType) => void;
  isLoading: boolean;
}

export const ForgotPasswordForm = ({
  onSubmit,
  isLoading,
}: ForgotPasswordFormProps) => {
  const form = useForm<ForgotPasswordFormDataType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  return (
    <form
      id="forgot-password"
      className="w-full flex flex-col justify-center items-center font-content"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              {/* <FieldLabel htmlFor="email" className="text-sm">
                Adresse email
              </FieldLabel> */}
              <Input
                {...field}
                id="email"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez votre email"
                autoComplete="email"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <CustomButton
        type="submit"
        form="forgot-password"
        isLoading={isLoading}
        className="w-full p-6 text-base bg-secondary-dark text-black mt-8 font-content"
      >
        Réinitialiser mon mot de passe
        <ArrowUpRight className="ml-5" />
      </CustomButton>
    </form>
  );
};
