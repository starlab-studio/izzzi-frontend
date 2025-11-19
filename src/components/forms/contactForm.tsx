"use client";

import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { contactSchema } from "./schemas/contactSchema";
import { Input } from "../ui/input";
import { Field, FieldError, FieldLabel, FieldGroup } from "../ui/field";
import CustomButton from "../CustomButton";
import { ArrowUpRight } from "lucide-react";
import { ContactFormData } from "@/types";
import { fetchContactFormConfig, submitContactRequest } from "@/services/contactService";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { handleApiError } from "@/utils/handleApiError.utils";

function ContactForm() {
    const router = useRouter();
    const t = useTranslations();

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            organization: "",
            lastName: "",
            firstName: "",
            email: "",
            phone: "",
            approxClasses: 0,
            message: "",
            wantsCallback: false,
        },
        mode: "onSubmit",
    });

    const { data: config, isLoading: loadingConfig } = useQuery({
        queryKey: ["contact-config"],
        queryFn: fetchContactFormConfig,
        staleTime: 5 * 60 * 1000,
    });

    useEffect(() => {
        if (typeof config?.defaultApproxClasses === "number") {
            form.setValue("approxClasses", config.defaultApproxClasses);
        }
    }, [config, form]);

    const { mutate: submitContact, isPending, error } = useMutation({
        mutationFn: submitContactRequest,
        onSuccess: () => {
            router.push("/contact/success");
            form.reset();
        },
        onError: (err) => handleApiError(err, t),
    });

    const onSubmit = (values: ContactFormData) => {
        submitContact(values);
    };

    return (

        <form
            id="contact"
            className="w-full flex flex-col justify-center items-center font-content"
            onSubmit={form.handleSubmit(onSubmit)}
            aria-busy={isPending || loadingConfig}
        >
            <FieldGroup>
            <Controller
                name="organization"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="organization" className="text-sm">École ou organisme</FieldLabel>
                        <Input
                            {...field}
                            id="organization"
                            aria-invalid={fieldState.invalid}
                            placeholder={config?.organizationPlaceholder ?? "Izzzi School"}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <Controller
                    name="lastName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="lastName" className="text-sm">Nom</FieldLabel>
                            <Input
                                {...field}
                                id="lastName"
                                aria-invalid={fieldState.invalid}
                                placeholder="Doe"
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
                            <FieldLabel htmlFor="firstName" className="text-sm">Prénom</FieldLabel>
                            <Input
                                {...field}
                                id="firstName"
                                aria-invalid={fieldState.invalid}
                                placeholder="John"
                                autoComplete="given-name"
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
            </div>

            <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="email" className="text-sm">Email professionnel</FieldLabel>
                        <Input
                            {...field}
                            id="email"
                            type="email"
                            aria-invalid={fieldState.invalid}
                            placeholder="hello@izzzi.io"
                            autoComplete="email"
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                )}
            />
            <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="phone" className="text-sm">Téléphone (pour rappel)</FieldLabel>
                        <Input
                            {...field}
                            id="phone"
                            type="tel"
                            aria-invalid={fieldState.invalid}
                            placeholder="06 00 00 00 00"
                            autoComplete="tel"
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                )}
            />

            <Controller
                name="approxClasses"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="approxClasses" className="text-sm">Nombre approximatif de classes / étudiants</FieldLabel>
                        <Input
                            id="approxClasses"
                            type="number"
                            inputMode="numeric"
                            value={field.value}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                            placeholder={(config?.defaultApproxClasses ?? 22).toString()}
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
                        <FieldLabel htmlFor="message" className="text-sm">Votre message</FieldLabel>
                        <textarea
                            {...field}
                            id="message"
                            rows={5}
                            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            placeholder={config?.messagePlaceholder ?? "Décrivez brièvement vos besoins"}
                            aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                )}
            />
            </FieldGroup>

            <Controller
                name="wantsCallback"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <div className="flex items-center gap-3 mt-5">
                            <input
                                id="wantsCallback"
                                type="checkbox"
                                className="h-4 w-4 rounded border border-input-normal"
                                checked={!!field.value}
                                onChange={(e) => field.onChange(e.target.checked)}
                            />
                            <FieldLabel htmlFor="wantsCallback" className="text-sm">
                                Je souhaite être rappelé(e) par un membre de l’équipe
                            </FieldLabel>
                        </div>
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                )}
            />

            {error && (
                <div className="text-destructive font-content text-sm">
                    {(error as any)?.response?.data?.message ?? "Une erreur est survenue lors de l’envoi de votre demande."}
                </div>
            )}

            <CustomButton
                type="submit"
                form="contact"
                isLoading={isPending}
                className="self-start w-auto p-6 text-base bg-secondary-dark text-black mt-8"
            >
                Envoyer ma demande
                <ArrowUpRight className="ml-5" />
            </CustomButton>
        </form>

    );
}

export default ContactForm;