"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { MoveUpRight, Info } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import RedirectLoaderModal from "../subjects/RedirectLoaderModal";
import { formSchema, FormData } from "./schemas/subjectFormSchema";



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
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)]"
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
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)]"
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
                                        className="w-[300px] h-[49px] rounded-[8px] border border-[var(--gris-15,#E0E0E0)]"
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
                        name="firstCourseDate"
                        render={({ field, fieldState }) => {
                            // Convert string YYYY-MM-DD to Date object
                            const parseDate = (dateStr: string | undefined): Date | null => {
                                if (!dateStr || !dateStr.trim()) return null;
                                // If already in YYYY-MM-DD format
                                if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                                    const [year, month, day] = dateStr.split("-").map(Number);
                                    return new Date(year, month - 1, day);
                                }
                                return null;
                            };

                            return (
                                <FormItem className="space-y-[10px]">
                                    <FormLabel>Date du premier cours (facultatif)</FormLabel>
                                    <FormControl>
                                        <DatePicker
                                            selectedDate={parseDate(field.value)}
                                            onChange={(date) => {
                                                field.onChange(date ? date.toISOString().split("T")[0] : "");
                                            }}
                                            placeholder="JJ/MM/AAAA"
                                            error={fieldState.invalid}
                                            onBlur={field.onBlur}
                                            name={field.name}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                    <FormField
                        control={formMethods.control}
                        name="lastCourseDate"
                        render={({ field, fieldState }) => {
                            // Convert string YYYY-MM-DD to Date object
                            const parseDate = (dateStr: string | undefined): Date | null => {
                                if (!dateStr || !dateStr.trim()) return null;
                                // If already in YYYY-MM-DD format
                                if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                                    const [year, month, day] = dateStr.split("-").map(Number);
                                    return new Date(year, month - 1, day);
                                }
                                return null;
                            };

                            return (
                                <FormItem className="space-y-[10px]">
                                    <FormLabel>Date du dernier cours (facultatif)</FormLabel>
                                    <FormControl>
                                        <DatePicker
                                            selectedDate={parseDate(field.value)}
                                            onChange={(date) => {
                                                field.onChange(date ? date.toISOString().split("T")[0] : "");
                                            }}
                                            placeholder="JJ/MM/AAAA"
                                            error={fieldState.invalid}
                                            onBlur={field.onBlur}
                                            name={field.name}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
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