"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Table, type Column } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Subject } from "@/types/subject";
import { ArrowUpRight, MoveUpRight, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";
import SubjectForm from "@/components/forms/SubjectForm";
import { FormData as SubjectFormData } from "@/components/forms/schemas/subjectFormSchema";
import { useListSubjects } from "@/hooks/subjects/useListSubjects";

export default function ClassesPage() {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [pendingDelete, setPendingDelete] = useState<{ row: Subject; index: number } | null>(null);
    const [editModal, setEditModal] = useState<{ row: Subject; index: number } | null>(null);

    const handleValidate = () => {
        console.log("Valider", subjects);
    };

    const classId = "mock-class-id";
    const { mutate: fetchSubjects, isPending } = useListSubjects(classId, {
        onSuccess: (data) => {
            setSubjects(data);
        },
    });

    useEffect(() => {
        fetchSubjects();
    }, [fetchSubjects]);

    const columns: Column<Subject>[] = [
        { key: "name", label: "Matière" },
        { key: "instructorName", label: "Nom de l’intervenant" },
        { key: "instructorEmail", label: "Email de l’intervenant" },
        {
            key: "firstCourseDate",
            label: "Date du premier cours",
            render: (value) => <span>{formatDate(value)}</span>,
        },
        {
            key: "lastCourseDate",
            label: "Date du dernier cours",
            render: (value) => <span>{formatDate(value)}</span>,
        },
    ];

    const handleEdit = (row: Subject, index: number) => {
        setSubjects((prev) => prev.map((r, i) => (i === index ? row : r)));
    };

    const handleDeleteRequest = (row: Subject, index: number) => {
        setPendingDelete({ row, index });
    };

    const handleDelete = (_row: Subject, index: number) => {
        setSubjects((prev) => prev.filter((_, i) => i !== index));
    };

    const handleConfirmDelete = () => {
        if (pendingDelete) {
            setSubjects((prev) => prev.filter((_, i) => i !== pendingDelete.index));
        }
        setPendingDelete(null);
    };

    const openEdit = (row: Subject, index: number) => {
        setEditModal({ row, index });
    };

    const closeEdit = () => {
        setEditModal(null);
    };

    const handleEditSubmit = (data: SubjectFormData) => {
        if (editModal) {
            setSubjects((prev) =>
                prev.map((r, i) => (i === editModal.index ? { ...r, ...data } : r))
            );
        }
        closeEdit();
    };

    return (
        <div className="bg-background min-h-screen">
        <main className="pt-24 px-4 md:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
                <h1 className="text-2xl font-semibold text-subtitle flex items-baseline gap-2">
                    Mes matières
                    <span className="font-content text-base font-regular">B3UI</span>
                </h1>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <Button
                        variant="outline"
                        asChild
                        className="w-full sm:w-[256px] h-[56px] gap-0.5 rounded-lg border border-gris-10"
                    >
                        <Link href="/classes/subjects/new" className="flex items-center justify-center sm:justify-between gap-0.5 px-4">
                            <span>Ajouter une matière</span>
                            <Plus className="w-4 h-4" />
                        </Link>
                    </Button>

                    <Button
                        type="submit"
                        className="bg-secondary-dark text-content hover:bg-secondary-light hover:border hover:border-solid hover:border-secondary-dark w-full sm:w-[154px] h-[56px] px-[26px] rounded-[8px]"
                        onClick={handleValidate}
                    >
                    Valider
                    <MoveUpRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="mt-4">
                {isPending ? (
                    <div className="bg-white p-8 text-center">Chargement...</div>
                ) : (
                    <Table<Subject>
                        data={subjects}
                        columns={columns}
                        onEdit={handleEdit}
                        onDelete={handleDeleteRequest}
                        onEditClick={openEdit}
                        editableRows={false}
                        className="bg-white"
                    />
                )}
            </div>

            <Modal
                open={!!editModal}
                onOpenChange={(open) => !open && closeEdit()}
            >
                {editModal && (
                    <>
                        <h2 className="text-lg font-semibold mb-4">Modifier la matière</h2>
                        <SubjectForm
                            onSubmit={handleEditSubmit}
                            defaultValues={editModal.row}
                            submitLabel="Modifier la matière"
                            showRedirectOnSubmit={false}
                            loading={false}
                        />
                    </>
                )}
            </Modal>

            <Modal
                open={!!pendingDelete}
                onOpenChange={(open) => !open && setPendingDelete(null)}
            >
                <h2 className="text-lg font-semibold mb-4">Supprimer cette matière ?</h2>
                <p className="font-content text-base text-content/80">
                    Cette action est irréversible. La matière et toutes ses<br></br> informations associées seront définitivement<br></br> supprimées. Voulez-vous vraiment continuer ?
                </p>

                <div className="mt-8 flex gap-6 items-center">
                    <button
                        className="inline-flex items-center justify-center gap-3 px-6 py-5 rounded-8px bg-secondary-dark hover:bg-secondary-light border border-solid border-secondary-dark text-content"
                        onClick={handleConfirmDelete}
                        title="Supprimer la matière"
                    >
                    Supprimer la matière
                    <ArrowUpRight/>
                    </button>
                    <button
                        className="inline-flex items-center justify-center gap-3 px-6 py-5 rounded-8px bg-transparent text-content hover:bg-gris-10"
                        onClick={() => setPendingDelete(null)}
                        title="Annuler"
                        >
                        Annuler
                    <MoveUpRight/>
                    </button>
                </div>
            </Modal>
        </main>
        </div>
    );
}