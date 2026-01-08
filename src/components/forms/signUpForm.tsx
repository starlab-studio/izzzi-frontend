"use client";

import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Input } from "../ui/input";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import { signUpBaseSchema, signUpAdminSchema } from "./schemas/signUpShema";
import CustomButton from "../CustomButton";

export type Role = "ADMIN" | "MEMBER";

export type SignUpFormDataType =
  | z.infer<typeof signUpAdminSchema>
  | z.infer<typeof signUpBaseSchema>;

export interface SigUpFormProps {
  role: Role;
  onSubmit: (data: z.infer<SignUpFormDataType>) => void;
  isLoading: boolean;
  defaultEmail?: string;
}

const SignUpForm = ({
  role,
  onSubmit,
  isLoading,
  defaultEmail,
}: SigUpFormProps) => {
  const schema = role === "ADMIN" ? signUpAdminSchema : signUpBaseSchema;

  const form = useForm<SignUpFormDataType>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: defaultEmail || "",
      password: "",
      ...(role === "ADMIN" && { organization: "" }),
    },
  });

  return (
    <form
      id="signup"
      className="w-full flex flex-col justify-center items-center font-content"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        {role === "ADMIN" && (
          <Controller
            name="organization"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="organization" className="text-sm">
                  Nom de l'établissement
                </FieldLabel>
                <Input
                  {...field}
                  id="organization"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nom de l'établissement"
                  autoComplete="organization"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        )}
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
                disabled={!!defaultEmail}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="lastName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="lastName" className="text-sm">
                Nom
              </FieldLabel>
              <Input
                {...field}
                id="lastName"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez votre nom"
                autoComplete="family-name"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="firstName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="firstName" className="text-sm">
                Prénom
              </FieldLabel>
              <Input
                {...field}
                id="firstName"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez votre prénom"
                autoComplete="given-name"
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
            </Field>
          )}
        />
      </FieldGroup>
      <CustomButton
        type="submit"
        form="signup"
        isLoading={isLoading}
        className="w-2/3 p-6 text-base bg-secondary-dark text-black mt-8"
      >
        Créer un compte
        <ArrowUpRight className="ml-5" />
      </CustomButton>
    </form>
  );
};
export default SignUpForm;
