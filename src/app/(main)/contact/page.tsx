"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import HashtagSection from "@/components/layouts/hashtag";
import { ContactFormConfig, ContactFormData } from "@/types";
import { fetchContactFormConfig, submitContactRequest } from "@/services/contactService";
import { MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

function ContactPage() {
    const [config, setConfig] = useState<ContactFormConfig | null>(null);
    const [loadingConfig, setLoadingConfig] = useState<boolean>(false);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
    const router = useRouter();

    const form = useForm<ContactFormData>({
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

    useEffect(() => {
        let mounted = true;
        setLoadingConfig(true);
        fetchContactFormConfig()
        .then((data) => {
            if (!mounted) return;
            setConfig(data);
            if (typeof data?.defaultApproxClasses === "number") {
                form.setValue("approxClasses", data.defaultApproxClasses);
            }
            if (data?.messagePlaceholder) {
            
            }
        })
        .catch(() => {
            
        })
        .finally(() => {
            if (mounted) setLoadingConfig(false);
        });

        return () => {
            mounted = false;
        };
    }, [form]);

    const onSubmit = async (values: ContactFormData) => {
        setSubmitting(true);
        setSubmitSuccess(false);
        setSubmitError(null);
        try {
            await submitContactRequest(values);
            setSubmitSuccess(true);
            router.push("/contact/success");
            form.reset({
                organization: "",
                lastName: "",
                firstName: "",
                email: "",
                phone: "",
                approxClasses: config?.defaultApproxClasses ?? 22,
                message: "",
                wantsCallback: false,
            });
        } catch (err: any) {
            setSubmitError(
                err?.response?.data?.message ??
                "Une erreur est survenue lors de l’envoi de votre demande."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-background">
        <div className="max-w-7xl mx-auto px-5 md:px-4 py-10 md:py-16">
            <div className="mb-8 md:mb-12 text-left md:text-center">
            <h1 className="font-title text-[22px] md:text-subtitle leading-tight text-content">
                Votre établissement dépasse nos <br className="hidden md:block" />
                formules standards ?
            </h1>
            <p className="mt-3 font-content text-sm md:text-base text-muted-foreground">
                L’équipe Izzzi vous accompagne pour créer une offre adaptée à votre nombre de
                <br className="hidden md:block" />
                classes, à vos besoins spécifiques ou à vos exigences administratives.
            </p>
            </div>

            <div className="max-w-[720px] mx-auto bg-white border border-input-normal rounded-lg shadow-sm p-5 md:p-6">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5 md:space-y-6"
                    aria-busy={submitting || loadingConfig}
                >
                <FormField
                    control={form.control}
                    name="organization"
                    rules={{ required: "Champ requis" }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>École ou organisme</FormLabel>
                            <FormControl>
                            <Input
                                {...field}
                                placeholder={config?.organizationPlaceholder ?? "Izzzi School"}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    <FormField
                        control={form.control}
                        name="lastName"
                        rules={{ required: "Champ requis" }}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Nom</FormLabel>
                            <FormControl>
                                <Input {...field} placeholder="Doe" />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="firstName"
                        rules={{ required: "Champ requis" }}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Prénom</FormLabel>
                            <FormControl>
                                <Input {...field} placeholder="John" />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="email"
                    rules={{
                        required: "Champ requis",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Email invalide",
                        },
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email professionnel</FormLabel>
                            <FormControl>
                            <Input {...field} type="email" placeholder="hello@izzzi.io" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Téléphone (pour rappel)</FormLabel>
                            <FormControl>
                            <Input {...field} type="tel" placeholder="06 00 00 00 00" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="approxClasses"
                    rules={{ min: { value: 0, message: "Doit être positif" } }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nombre approximatif de classes / étudiants</FormLabel>
                            <FormControl>
                            <Input
                                {...field}
                                type="number"
                                inputMode="numeric"
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                placeholder={(config?.defaultApproxClasses ?? 22).toString()}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="message"
                    rules={{ required: "Champ requis" }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Votre message</FormLabel>
                            <FormControl>
                            <textarea
                                {...field}
                                rows={5}
                                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring font-content"
                                placeholder={
                                config?.messagePlaceholder ?? "Décrivez brièvement vos besoins"
                                }
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="wantsCallback"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center gap-3">
                            <FormControl>
                                <input
                                id="wantsCallback"
                                type="checkbox"
                                className="h-4 w-4 rounded border border-input-normal"
                                checked={field.value}
                                onChange={(e) => field.onChange(e.target.checked)}
                                />
                            </FormControl>
                            <FormLabel htmlFor="wantsCallback">
                                Je souhaite être rappelé(e) par un membre de l’équipe
                            </FormLabel>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {submitError && (
                    <div className="text-destructive font-content text-sm">{submitError}</div>
                )}
                {submitSuccess && (
                    <div className="text-tertiary font-content text-sm">
                    Merci ! Votre demande a bien été envoyée.
                    </div>
                )}

                <div className="pt-2">
                    <Button
                        type="submit"
                        className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                        disabled={submitting}
                    >
                        {submitting ? "Envoi en cours..." : "Envoyer ma demande"}
                    <MoveUpRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                </div>
                </form>
            </Form>
            </div>
        </div>

        <HashtagSection />
        </div>
    );
};

export default ContactPage;