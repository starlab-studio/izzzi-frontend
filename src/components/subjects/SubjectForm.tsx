"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MoveUpRight, Info } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import RedirectLoaderModal from "./RedirectLoaderModal";

const formSchema = z.object({
    name: z
        .string()
        .min(1, "Le nom de la matière est requis.")
        .min(2, "Le nom de la matière doit contenir au moins 2 caractères.")
        .max(100, "Le nom de la matière ne peut pas dépasser 100 caractères."),
    instructorName: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((val) => !val || val.length >= 2, {
            message: "Le nom de l'intervenant doit contenir au moins 2 caractères."
        }),
    instructorEmail: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((val) => !val || z.string().email().safeParse(val).success, {
            message: "L'email doit être valide."
        }),
    firstCourseDate: z.string().optional().or(z.literal("")),
    lastCourseDate: z.string().optional().or(z.literal(""))
});

export type FormData = z.infer<typeof formSchema>;

interface SubjectFormProps {
    onSubmit: (data: FormData) => void;
    defaultValues?: Partial<FormData>;
    loading?: boolean;
    resetForm?: boolean;
    submitLabel?: string;
    showRedirectOnSubmit?: boolean;
}

export default function SubjectForm({ onSubmit, defaultValues, loading = false, resetForm = false, submitLabel = "Créer la matière", showRedirectOnSubmit = true }: SubjectFormProps) {
    const formMethods = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: defaultValues?.name || "",
            instructorName: defaultValues?.instructorName || "",
            instructorEmail: defaultValues?.instructorEmail || "",
            firstCourseDate: defaultValues?.firstCourseDate || "",
            lastCourseDate: defaultValues?.lastCourseDate || "",
        },
    });

    const [showRedirectModal, setShowRedirectModal] = useState(false);

    const onValidSubmit = (data: FormData) => {
        if (showRedirectOnSubmit) {
            setShowRedirectModal(true);
        }
        onSubmit(data);
    };

    return (
        <Form {...formMethods}>
            <form onSubmit={formMethods.handleSubmit(onValidSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={formMethods.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem className="space-y-[10px]">
                                <FormLabel>Nom de la matière</FormLabel>
                                <FormControl>
                                    <Input
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)] text-content/30"
                                        placeholder="Entrez le nom de la matière"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={formMethods.control}
                        name="instructorName"
                        render={({ field }) => (
                            <FormItem className="space-y-[10px]">
                                <FormLabel>Nom de l&apos;intervenant</FormLabel>
                                <FormControl>
                                    <Input
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)] text-content/30"
                                        placeholder="Entrez le nom de l&apos;intervenant"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={formMethods.control}
                        name="instructorEmail"
                        render={({ field }) => (
                            <FormItem className="space-y-[10px] md:col-span-2">
                                <FormLabel>Email de l&apos;intervenant (facultatif)</FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)] text-content/30"
                                        placeholder="Entrez l&apos;email de l&apos;intervenant"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={formMethods.control}
                        name="lastCourseDate"
                        render={({ field }) => (
                            <FormItem className="space-y-[10px]">
                                <FormLabel>Date du dernier cours (facultatif)</FormLabel>
                                <FormControl>
                                    <Input
                                        type="date"
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)] text-content/30"
                                        placeholder="JJ/MM/AAAA"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={formMethods.control}
                        name="firstCourseDate"
                        render={({ field }) => (
                            <FormItem className="space-y-[10px]">
                                <FormLabel>Date du premier cours (facultatif)</FormLabel>
                                <FormControl>
                                    <Input
                                        type="date"
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)] text-content/30"
                                        placeholder="JJ/MM/AAAA"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-1">
                    <p className="text-sm text-content flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        <span>Après création, vous serez redirigé vers la liste de vos matières.</span>
                    </p>
                </div>
                
                <Button type="submit" className="bg-secondary-dark text-content hover:bg-secondary-light hover:border hover:border-solid hover:border-secondary-dark w-fit h-[45px] px-[26px]">
                    {loading ? `${submitLabel}...` : submitLabel}
                    <MoveUpRight className="w-4 h-4" />
                </Button>
            </form>
            {showRedirectOnSubmit && <RedirectLoaderModal open={showRedirectModal} />}
        </Form>
    );
}