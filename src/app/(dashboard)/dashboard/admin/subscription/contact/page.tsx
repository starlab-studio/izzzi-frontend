"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel, FieldGroup } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { ArrowUpRight, MoveUpLeft } from "lucide-react";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { ContactService } from "@/services/contact.service";
import type { CreateContactRequestInput } from "@/types/contact";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui";

const dashboardContactSchema = z.object({
  numberOfClasses: z
    .number()
    .int("Doit être un nombre entier")
    .min(1, "Le nombre de classes doit être au moins 1")
    .max(1000, "Le nombre de classes ne peut pas dépasser 1000"),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(1000, "Le message ne peut pas dépasser 1000 caractères"),
});

type DashboardContactFormData = z.infer<typeof dashboardContactSchema>;

export default function DashboardContactPage() {
  const router = useRouter();
  const { currentOrganization, isLoading: isLoadingOrganization } = useCurrentOrganization();
  const { data: currentUser, isLoading: isLoadingUser } = useCurrentUser();

  const form = useForm<DashboardContactFormData>({
    resolver: zodResolver(dashboardContactSchema),
    defaultValues: {
      numberOfClasses: 20,
      message: "",
    },
    mode: "onSubmit",
  });

  const submitContactMutation = useMutation({
    mutationFn: (data: CreateContactRequestInput) =>
      ContactService.submitContactRequest(data),
    onSuccess: () => {
      toast.success("Votre demande a été envoyée avec succès");
      router.push("/dashboard/admin/subscription/contact/success");
    },
    onError: () => {
      toast.error("Erreur lors de l'envoi de votre demande");
    },
  });

  const onSubmit = (values: DashboardContactFormData) => {
    if (!currentOrganization || !currentUser) {
      toast.error("Impossible de récupérer les informations de l'organisation");
      return;
    }

    const contactData: CreateContactRequestInput = {
      firstName: currentUser.firstName,
      lastName: currentUser.lastName,
      email: currentUser.email,
      organizationName: currentOrganization.name,
      numberOfClasses: values.numberOfClasses,
      message: values.message,
    };

    submitContactMutation.mutate(contactData);
  };

  const handleBack = () => {
    router.push("/dashboard/admin/subscription");
  };

  if (isLoadingOrganization || isLoadingUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner message="Chargement..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center gap-[13px] mb-[24px]">
        <button
          onClick={handleBack}
          className="flex items-center gap-3 group w-fit"
        >
          <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
            <MoveUpLeft className="w-4 h-4 text-content" />
          </div>
          <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
            Retour
          </span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="text-center space-y-3 mb-8">
          <h1 className="font-title text-headline md:text-subtitle leading-tight text-content">
            Votre établissement dépasse nos <br className="hidden md:block" />
            formules standards ?
          </h1>
          <p className="font-content text-sm md:text-base text-muted-foreground">
            L'équipe Izzzi vous accompagne pour créer une offre adaptée à votre nombre de
            <br className="hidden md:block" />
            classes, à vos besoins spécifiques ou à vos exigences administratives.
          </p>
        </div>

        <div className="bg-white border border-input-normal rounded-lg shadow-sm p-5 md:p-6">
          <form
            id="dashboard-contact"
            className="w-full flex flex-col justify-center items-center font-content"
            onSubmit={form.handleSubmit(onSubmit)}
            aria-busy={submitContactMutation.isPending}
          >
            <FieldGroup>
              <div className="mb-4 p-4 bg-secondary-light rounded-lg">
                <p className="font-content text-sm text-muted-foreground mb-2">
                  Informations de l'organisation
                </p>
                <p className="font-content text-sm font-medium text-content">
                  {currentOrganization?.name}
                </p>
                <p className="font-content text-xs text-muted-foreground mt-1">
                  {currentUser?.firstName} {currentUser?.lastName} - {currentUser?.email}
                </p>
              </div>

              <Controller
                name="numberOfClasses"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="numberOfClasses" className="text-sm">
                      Nombre de classes
                    </FieldLabel>
                    <Input
                      id="numberOfClasses"
                      type="number"
                      inputMode="numeric"
                      value={field.value}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      placeholder="20"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="message"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="message" className="text-sm">
                      Votre message
                    </FieldLabel>
                    <textarea
                      {...field}
                      id="message"
                      rows={5}
                      className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      placeholder="Décrivez brièvement vos besoins et vos exigences spécifiques..."
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </FieldGroup>

            {submitContactMutation.error && (
              <div className="text-destructive font-content text-sm mt-4">
                {(submitContactMutation.error as any)?.response?.data?.message ??
                  "Une erreur est survenue lors de l'envoi de votre demande."}
              </div>
            )}

            <CustomButton
              type="submit"
              form="dashboard-contact"
              isLoading={submitContactMutation.isPending}
              className="self-start w-auto p-6 text-base bg-secondary-dark text-black mt-8"
            >
              Envoyer ma demande
              <ArrowUpRight className="ml-5" />
            </CustomButton>
          </form>
        </div>
      </div>
    </div>
  );
}

