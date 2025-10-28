"use client";

import * as z from "zod";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Input } from "../ui/input";
import CustomButton from "../customButton";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import { signInSchema } from "./schemas/signInSchema";

export type SignInFormDataType = z.infer<typeof signInSchema>;

export interface SiginFormProps {
  onSubmit: (data: z.infer<SignInFormDataType>) => void;
  isLoading: boolean;
}

export const SignInForm = ({ onSubmit, isLoading }: SiginFormProps) => {
  const form = useForm<SignInFormDataType>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <form
      id="signin"
      className="w-full flex flex-col justify-center items-center font-content"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email" className="text-sm">
                Adresse email
              </FieldLabel>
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
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password" className="text-sm">
                Mot de passe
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
              <div className="flex justify-end">
                <Link href="forgot-password" className="underline text-sm">
                  Mot de passe oublié ?
                </Link>
              </div>
            </Field>
          )}
        />
      </FieldGroup>
      <CustomButton
        type="submit"
        form="signin"
        isLoading={isLoading}
        className="w-2/3 p-6 text-base bg-secondary-dark text-black mt-8"
      >
        Se connecter
        <ArrowUpRight className="ml-5" />
      </CustomButton>
    </form>
  );
};
