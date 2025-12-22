"use client";

import * as React from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Field, FieldLabel, FieldGroup, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import CustomButton from "@/components/CustomButton";
import { passwordSchema, PasswordFormData } from "./schemas/passwordSchema";

export interface PasswordFormProps {
  onSubmit: (data: PasswordFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  isEditing?: boolean;
  onEdit?: () => void;
}

export function PasswordForm({
  onSubmit,
  onCancel,
  isLoading = false,
  isEditing = false,
  onEdit,
}: PasswordFormProps) {
  const form = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const handleSubmit = (data: PasswordFormData) => {
    onSubmit(data);
    // Réinitialiser le formulaire après soumission
    form.reset();
  };

  if (!isEditing) {
    return (
      <div className="bg-white border border-input-normal rounded-[8px] p-14 flex flex-col gap-[38px] items-start">
        <p className="font-title text-[18px] text-content">
          Modifier mon mot de passe
        </p>
        <FieldGroup className="w-full max-w-[342px]">
          <Field>
            <FieldLabel className="text-sm">Ancien mot de passe</FieldLabel>
            <Input
              type="password"
              disabled
              placeholder="Entrez votre ancien mot de passe"
              className="px-5 py-[19px]"
            />
          </Field>
          <Field>
            <FieldLabel className="text-sm">Nouveau</FieldLabel>
            <div className="flex flex-col gap-2">
              <Input
                type="password"
                disabled
                placeholder="Entrez votre nouveau mot de passe"
                className="px-5 py-[19px]"
              />
              {/* Indicateurs de force du mot de passe */}
              <div className="flex gap-[30px] items-start opacity-30">
                <div className="flex gap-1 items-center justify-center">
                  <div className="w-[3px] h-[3px] rounded-full bg-content" />
                  <p className="font-content text-[10px] text-content">
                    8 caractères
                  </p>
                </div>
                <div className="flex gap-1 items-center justify-center">
                  <div className="w-[3px] h-[3px] rounded-full bg-content" />
                  <p className="font-content text-[10px] text-content">
                    1 minuscule
                  </p>
                </div>
                <div className="flex gap-1 items-center justify-center">
                  <div className="w-[3px] h-[3px] rounded-full bg-content" />
                  <p className="font-content text-[10px] text-content">
                    1 majuscule
                  </p>
                </div>
              </div>
            </div>
          </Field>
          <Field>
            <FieldLabel className="text-sm">Confirmez votre nouveau mot de passe</FieldLabel>
            <Input
              type="password"
              disabled
              placeholder="Entrez votre nouveau mot de passe"
              className="px-5 py-[19px]"
            />
          </Field>
        </FieldGroup>
        <CustomButton
          onClick={onEdit}
          className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
        >
          Modifier
          <ArrowUpRight className="w-4 h-4" />
        </CustomButton>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="bg-white border border-input-normal rounded-[8px] p-14 flex flex-col gap-[38px] items-start w-full"
    >
      <p className="font-title text-[18px] text-content">
        Modifier mon mot de passe
      </p>
      <FieldGroup className="w-full max-w-[342px]">
        <Controller
          name="oldPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Ancien mot de passe</FieldLabel>
              <Input
                {...field}
                type="password"
                placeholder="Entrez votre ancien mot de passe"
                className="px-5 py-[19px]"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        <Controller
          name="newPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Nouveau</FieldLabel>
              <div className="flex flex-col gap-2">
                <Input
                  {...field}
                  type="password"
                  placeholder="Entrez votre nouveau mot de passe"
                  className="px-5 py-[19px]"
                  aria-invalid={fieldState.invalid}
                />
                {/* Indicateurs de force du mot de passe */}
                <div className="flex gap-[30px] items-start opacity-30">
                  <div className="flex gap-1 items-center justify-center">
                    <div className="w-[3px] h-[3px] rounded-full bg-content" />
                    <p className="font-content text-[10px] text-content">
                      8 caractères
                    </p>
                  </div>
                  <div className="flex gap-1 items-center justify-center">
                    <div className="w-[3px] h-[3px] rounded-full bg-content" />
                    <p className="font-content text-[10px] text-content">
                      1 minuscule
                    </p>
                  </div>
                  <div className="flex gap-1 items-center justify-center">
                    <div className="w-[3px] h-[3px] rounded-full bg-content" />
                    <p className="font-content text-[10px] text-content">
                      1 majuscule
                    </p>
                  </div>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </div>
            </Field>
          )}
        />
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Confirmez votre nouveau mot de passe</FieldLabel>
              <Input
                {...field}
                type="password"
                placeholder="Entrez votre nouveau mot de passe"
                className="px-5 py-[19px]"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <div className="flex gap-4">
        <CustomButton
          type="submit"
          isLoading={isLoading}
          className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
        >
          Enregistrer
          <ArrowUpRight className="w-4 h-4" />
        </CustomButton>
        {onCancel && (
          <CustomButton
            type="button"
            onClick={onCancel}
            variant="outline"
            className="bg-white border border-input-normal hover:bg-background text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
          >
            Annuler
          </CustomButton>
        )}
      </div>
    </form>
  );
}

