"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SubjectForm from "@/components/forms/SubjectForm";
import { ArrowUpLeft, Upload, Download } from "lucide-react";
import { HowItWorksModal } from "@/components/modals/subjects/HowItWorksModal";
import { useCreateSubject } from "@/hooks/subjects/useCreateSubject";
import { useBulkCreateSubjects } from "@/hooks/subjects/useBulkCreateSubjects";
import { FormData } from "@/components/forms/schemas/subjectFormSchema";
import { parseSubjectsCSV, validateSubjects, downloadCsvTemplate } from "@/lib/csv/subjects";
import CustomButton from "@/components/CustomButton";
import toast from "react-hot-toast";

export default function NewSubjectsPage() {
    const params = useParams();
    const router = useRouter();
    const classId = params.classId as string;
    const [notice, setNotice] = useState<string | null>(null);
    const [isHelpOpen, setIsHelpOpen] = useState(false);

    const { mutate: createOne, isPending: isCreating } = useCreateSubject(classId, {
        onSuccess: (res) => {
            if (res.success) {
                setNotice("Matière créée avec succès !");
                router.push(`/classes/subjects/${classId}`);
            } else {
                setNotice(res.message || "Erreur");
            }
        },
    });

    const handleSubmit = (data: FormData) => {
        const requestData = {
            name: data.name,
            description: null,
            color: undefined,
            instructorName: data.instructorName?.trim() || null,
            instructorEmail: data.instructorEmail?.trim() || null,
            firstCourseDate: data.firstCourseDate || null,
            lastCourseDate: data.lastCourseDate || null,
        };
        createOne(requestData);
    };

    const bulkCreateSubjectsMutation = useBulkCreateSubjects(classId, {
        onSuccess: (_res, rows) => {
            setNotice(`${rows.length} matière(s) créées avec succès !`);
            router.push(`/classes/subjects/${classId}`);
        },
    });

    const handleDownloadTemplate = () => {
        downloadCsvTemplate();
    };

    const handleImportCSV = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".csv";
        input.onchange = async (e: Event) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file) {
                return;
            }

            try {
                const subjects = await parseSubjectsCSV(file);
                
                if (!subjects || subjects.length === 0) {
                    toast.error("Aucune matière trouvée dans le fichier CSV. Vérifiez le format du fichier.");
                    return;
                }

                const validation = validateSubjects(subjects);
                
                if (!validation.valid) {
                    toast.error(`Erreurs de validation:\n${validation.errors.join('\n')}`, { duration: 5000 });
                    return;
                }

                try {
                    await bulkCreateSubjectsMutation.mutateAsync(subjects);
                } catch (error) {
                    console.error("Error importing subjects:", error);
                    toast.error("Erreur lors de l'import des matières");
                }
            } catch (error) {
                console.error("Error parsing CSV:", error);
                toast.error(`Erreur lors de la lecture du fichier CSV: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
            } finally {
                input.remove();
            }
        };
        input.click();
    };

    return (
        <main className="bg-background min-h-screen">
        <div className="py-6 space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-content shadow text-lg">
                        <ArrowUpLeft size={12} />
                    </span>
                    <Link href="/classes" className="font-content text-sm text-content hover:text-primary-dark underline underline-offset-4">
                        Retour aux informations de la classe
                    </Link>
                </div>
            </div>

            <div className="relative min-h-[2.5rem] mb-2">
                <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-content shadow font-title text-sm">
                    2/2
                </span>
                <span className="absolute left-1/2 -top-8 translate-x-14 inline-block text-center font-fantasy font-regular text-xl rotate-[-12deg]">
                    On y est <br></br>presque&nbsp;!
                </span>
            </div>

            <h1 className="font-title font-regular text-content text-center mx-auto w-[356px] max-[356px]:w-[90%] h-[23px] leading-[23px] max-[320px]:text-[20px] text-[24px] sm:text-[28px] md:text-subtitle">
                Entrer les matières
            </h1>

            <Card className="max-w-3xl mx-auto bg-white p-card">
            <CardHeader>
                <CardTitle className="font-title text-lg text-content">Télécharger le CSV pour ajouter toutes tes matières d'un coup.</CardTitle>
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
                <div className="flex gap-4 sm:gap-[22px] items-center flex-wrap md:flex-nowrap">
                    <CustomButton
                        type="button"
                        onClick={handleImportCSV}
                        className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-sm sm:text-base text-content"
                    >
                        Importer un fichier CSV
                        <Upload className="h-4 w-4" />
                    </CustomButton>
                    <CustomButton
                        type="button"
                        onClick={handleDownloadTemplate}
                        className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-background border border-input-normal hover:bg-background/80 rounded-lg h-auto font-content text-sm sm:text-base text-content"
                    >
                        Télécharger notre modèle CSV
                        <Download className="h-4 w-4" />
                    </CustomButton>
                </div>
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
                <SubjectForm onSubmit={handleSubmit} loading={isCreating} />
                {notice && (
                <div className="mt-4 p-3 rounded-md border border-input-normal bg-background-muted font-content text-sm text-content">
                    {notice}
                </div>
                )}
            </CardContent>
            </Card>
        </div>
        <HowItWorksModal 
          open={isHelpOpen} 
          onOpenChange={setIsHelpOpen}
        />
        </main>
    );
}

