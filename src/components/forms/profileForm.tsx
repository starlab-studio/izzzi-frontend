"use client";

import * as React from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";

import { Field, FieldLabel, FieldGroup, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import CustomButton from "@/components/CustomButton";
import { profileSchema, ProfileFormData } from "./schemas/profileSchema";

export interface ProfileFormProps {
  initialData?: {
    firstName: string;
    lastName: string;
    email: string;
    organization: string;
  };
  onSubmit: (data: ProfileFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  isEditing?: boolean;
  onEdit?: () => void;
  showOrganization?: boolean;
}

export function ProfileForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditing = false,
  onEdit,
  showOrganization = true,
}: ProfileFormProps) {
  // Create conditional schema - make organization optional if not shown
  const formSchema = React.useMemo(() => {
    if (showOrganization) {
      return profileSchema;
    }
    return profileSchema.extend({
      organization: z.string().optional(),
    });
  }, [showOrganization]);

  type FormData = z.infer<typeof formSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: initialData?.firstName || "",
      lastName: initialData?.lastName || "",
      email: initialData?.email || "",
      organization: showOrganization ? (initialData?.organization || "") : undefined,
    },
  });

  React.useEffect(() => {
    if (initialData) {
      form.reset({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        email: initialData.email,
        organization: initialData.organization,
      });
    }
  }, [initialData, form]);

  const handleSubmit = (data: FormData) => {
    // Convert to ProfileFormData format (organization is always string in onSubmit)
    onSubmit({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      organization: data.organization || "",
    });
  };

  if (!isEditing) {
    return (
      <div className="bg-white border border-input-normal rounded-[8px] p-14 flex flex-col gap-[38px] items-start">
        <p className="font-title text-[18px] text-content">
          Modifier mes informations personnelles
        </p>
        <FieldGroup className="w-full max-w-[342px]">
          <Field>
            <FieldLabel className="text-sm">Prénom</FieldLabel>
            <Input
              value={form.watch("firstName")}
              disabled
              placeholder="Entrez votre prénom"
              className="px-5 py-[19px]"
            />
          </Field>
          <Field>
            <FieldLabel className="text-sm">Nom</FieldLabel>
            <Input
              value={form.watch("lastName")}
              disabled
              placeholder="Entrez votre nom"
              className="px-5 py-[19px]"
            />
          </Field>
          <Field>
            <FieldLabel className="text-sm">Email</FieldLabel>
            <Input
              type="email"
              value={form.watch("email")}
              disabled
              placeholder="Entrez votre email"
              className="px-5 py-[19px]"
            />
          </Field>
          {showOrganization && (
          <Field>
            <FieldLabel className="text-sm">Établissement</FieldLabel>
            <Input
              value={form.watch("organization")}
              disabled
              placeholder="Entrez le nom de l'établissement"
              className="px-5 py-[19px]"
            />
          </Field>
          )}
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
      onSubmit={form.handleSubmit((data) => handleSubmit(data))}
      className="bg-white border border-input-normal rounded-[8px] p-14 flex flex-col gap-[38px] items-start w-full"
    >
      <p className="font-title text-[18px] text-content">
        Modifier mes informations personnelles
      </p>
      <FieldGroup className="w-full max-w-[342px]">
        <Controller
          name="firstName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Prénom</FieldLabel>
              <Input
                {...field}
                placeholder="Entrez votre prénom"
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
          name="lastName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Nom</FieldLabel>
              <Input
                {...field}
                placeholder="Entrez votre nom"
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
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Email</FieldLabel>
              <Input
                {...field}
                type="email"
                placeholder="Entrez votre email"
                className="px-5 py-[19px]"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {showOrganization && (
        <Controller
          name="organization"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="text-sm">Établissement</FieldLabel>
              <Input
                {...field}
                placeholder="Entrez le nom de l'établissement"
                className="px-5 py-[19px]"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        )}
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

