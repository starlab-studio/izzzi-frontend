"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useGoogleCompleteRegistration } from "@/hooks/auth/useGoogleAuth";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";
import { Spinner } from "@/components/ui";

const companyNameSchema = z.object({
  companyName: z
    .string()
    .min(2, "Le nom de l'entreprise doit contenir au moins 2 caractères")
    .max(100, "Le nom de l'entreprise ne peut pas dépasser 100 caractères"),
});

type CompanyNameFormData = z.infer<typeof companyNameSchema>;

function CompleteRegistrationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations();

  const pendingToken = searchParams.get("pendingToken");
  const email = searchParams.get("email");
  const firstName = searchParams.get("firstName") || "";
  const lastName = searchParams.get("lastName") || "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyNameFormData>({
    resolver: zodResolver(companyNameSchema),
  });

  const {
    mutate: completeRegistration,
    isPending,
    error,
  } = useGoogleCompleteRegistration({
    onSuccess: () => {
      toast.success("Inscription complétée avec succès");
      router.replace("/classes");
    },
  });

  useEffect(() => {
    if (!pendingToken || !email) {
      toast.error("Paramètres manquants. Veuillez recommencer l'inscription.");
      router.replace("/auth/authenticate?tab=signup");
    }
  }, [pendingToken, email, router]);

  const onSubmit = (data: CompanyNameFormData) => {
    if (!pendingToken) {
      toast.error("Token manquant. Veuillez recommencer l'inscription.");
      return;
    }

    completeRegistration({
      pendingToken,
      companyName: data.companyName,
    });
  };

  if (!pendingToken || !email) {
    return (
      <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
        <div className="text-content">Paramètres manquants...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold mb-6 text-center">
            Complétez votre inscription
          </h1>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">
              Email: <span className="font-semibold">{email}</span>
            </p>
            {(firstName || lastName) && (
              <p className="text-sm text-gray-600">
                Nom:{" "}
                <span className="font-semibold">
                  {firstName} {lastName}
                </span>
              </p>
            )}
          </div>

          {error && (
            <ErrorAlert
              message={getErrorMessage(error)}
              errors={getDetailedErrors(error, t)}
              className="mb-4"
            />
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                htmlFor="companyName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Nom de l'entreprise *
              </label>
              <input
                {...register("companyName")}
                type="text"
                id="companyName"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Entrez le nom de votre entreprise"
                disabled={isPending}
              />
              {errors.companyName && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.companyName.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Traitement..." : "Finaliser l'inscription"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CompleteRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
          <Spinner message="Chargement de la page de complétion de l'inscription..." />
        </div>
      }
    >
      <CompleteRegistrationForm />
    </Suspense>
  );
}
