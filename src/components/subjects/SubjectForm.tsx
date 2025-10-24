"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Subject } from "@/types/subject";
import { MoveUpRight, Info } from "lucide-react";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

interface SubjectFormProps {
    onSubmit: (s: Subject) => Promise<void>;
    defaultValues?: Partial<Subject>;
}

export default function SubjectForm({ onSubmit, defaultValues }: SubjectFormProps) {
    const formMethods = useForm<Subject>({
        defaultValues: {
            name: defaultValues?.name || "",
            instructorName: defaultValues?.instructorName || "",
            instructorEmail: defaultValues?.instructorEmail || "",
            firstCourseDate: defaultValues?.firstCourseDate || "",
            lastCourseDate: defaultValues?.lastCourseDate || "",
        },
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const onValidSubmit = async (data: Subject) => {
        setMessage(null);
        setLoading(true);
        try {
            await onSubmit(data);
            setMessage("Matière créée avec succès (mock).");
            formMethods.reset({
                name: "",
                instructorName: "",
                instructorEmail: "",
                firstCourseDate: "",
                lastCourseDate: "",
            });
        } catch (err: unknown) {
            const msg =
                typeof err === "string"
                    ? err
                    : err instanceof Error
                    ? err.message
                    : "Une erreur est survenue.";
            setMessage(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form {...formMethods}>
            <form onSubmit={formMethods.handleSubmit(onValidSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={formMethods.control}
                        name="name"
                        rules={{ required: "Le nom de la matière est requis." }}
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
                    {loading ? "Création..." : "Créer la matière"}
                    <MoveUpRight className="w-4 h-4" />
                </Button>
            </form>
        </Form>
    );
}