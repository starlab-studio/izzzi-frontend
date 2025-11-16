"use client";

import Link from "next/link";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage } from "@/utils/handleApiError.utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SubjectForm from "@/components/subjects/SubjectForm";
import { createSubject, bulkCreateSubjects } from "@/lib/api/subjects";
import { Subject } from "@/types/subject";
import { MoveUpLeft } from "lucide-react";
import SubjectCsvImport from "@/components/subjects/SubjectCsvImport";
import HelpCsvModal from "@/components/subjects/HelpCsvModal";

export default function NewSubjectsPage() {
    const [classId] = useState("mock-class-1");
    const [notice, setNotice] = useState<string | null>(null);
    const [isHelpOpen, setIsHelpOpen] = useState(false);

    const t = useTranslations();

    const { mutate: createOne, isPending: isCreating } = useMutation({
        mutationFn: (s: Subject) => createSubject(classId, s),
        onSuccess: (res) => setNotice(res.success ? "Matière créée (mock)" : res.message || "Erreur"),
        onError: (error) => setNotice(getApiErrorMessage(error, t)),
    });

    const { mutateAsync: bulkCreateAll } = useMutation({
        mutationFn: (rows: Subject[]) => bulkCreateSubjects(classId, rows),
        onSuccess: (_res, rows) => setNotice(`${rows.length} matière(s) créées (mock)`),
        onError: (error) => setNotice(getApiErrorMessage(error, t)),
    });

    const handleBulkCreate = async (rows: Subject[]) => {
        await bulkCreateAll(rows);
    };

    return (
        <main className="bg-background min-h-screen">
        <div className="py-6 space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-content shadow text-lg">
                        <MoveUpLeft size={12} />
                    </span>
                    <Link href="/dashboard/classes" className="font-content text-sm text-content hover:text-primary-dark underline underline-offset-4">
                        Retour aux informations de la classe
                    </Link>
                </div>
            </div>

            <div className="relative min-h-[2.5rem] mb-2">
                <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-content shadow font-title text-sm">
                    2/2
                </span>
                <span className="absolute left-1/2 -top-8 translate-x-14 inline-block text-center font-fantasy font-regular text-xl rotate-[-12deg]">
                    On y est <br></br>presque !
                </span>
            </div>

            <h1 className="font-title font-regular text-content text-center mx-auto w-[356px] max-[356px]:w-[90%] h-[23px] leading-[23px] max-[320px]:text-[20px] text-[24px] sm:text-[28px] md:text-subtitle">
                Entrer les matières
            </h1>

            <Card className="max-w-3xl mx-auto bg-white p-card">
            <CardHeader>
                <CardTitle className="font-title text-lg text-content">Télécharger le CSV pour ajouter toutes tes matières d’un coup.</CardTitle>
                <CardDescription className="font-content text-sm">
                    <button
                        type="button"
                        className="underline underline-offset-4 hover:text-primary-dark"
                        onClick={() => setIsHelpOpen(true)}
                    >
                        Comment ça marche ?
                    </button>
                    <span className="ml-2">(1 minute)</span>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <SubjectCsvImport onBulkCreate={handleBulkCreate} />
            </CardContent>
            </Card>

            <div className="flex justify-center">
                <span className="font-title font-regular text-subtitle text-primary">ou</span>
            </div>

            <Card className="max-w-3xl mx-auto bg-white p-card">
            <CardHeader>
                <CardTitle className="font-title text-lg text-content">Ajouter les matières une par une.</CardTitle>
            </CardHeader>
            <CardContent>
                <SubjectForm onSubmit={createOne} loading={isCreating} />
                {notice && (
                <div className="mt-4 p-3 rounded-md border border-input-normal bg-background-muted font-content text-sm text-content">
                    {notice}
                </div>
                )}
            </CardContent>
            </Card>
        </div>
        <HelpCsvModal open={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
        </main>
    );
}