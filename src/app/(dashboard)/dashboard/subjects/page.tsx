"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Table, type Column } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import { Subject } from "@/types/subject";
import { MoveUpRight, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export default function ClassesPage() {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [pendingDelete, setPendingDelete] = useState<{ row: Subject; index: number } | null>(null);
    const [editModal, setEditModal] = useState<{ row: Subject; index: number } | null>(null);
    const [editForm, setEditForm] = useState<Subject | null>(null);

    const handleValidate = () => {
        console.log("Valider", subjects);
    };

    useEffect(() => {
        const mockRows: Subject[] = [
        {
            id: "mock-1",
            name: "UI design",
            instructorName: "Kathleen Alcini",
            instructorEmail: "kathleen.alcini@jedy.fr",
            firstCourseDate: "2022-08-31",
            lastCourseDate: "2022-12-31",
        },
        {
            id: "mock-2",
            name: "UI design",
            instructorName: "Kathleen Alcini",
            instructorEmail: "kathleen.alcini@jedy.fr",
            firstCourseDate: "2022-08-31",
            lastCourseDate: "2022-12-31",
        },
        ];
        setSubjects(mockRows);
    }, []);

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

    const openEdit = (row: Subject, index: number) => {
        setEditModal({ row, index });
        setEditForm({ ...row });
    };

    const closeEdit = () => {
        setEditModal(null);
        setEditForm(null);
    };

    const handleEditSubmit = () => {
        if (editModal && editForm) {
            setSubjects((prev) =>
                prev.map((r, i) => (i === editModal.index ? { ...r, ...editForm } : r))
            );
        }
        closeEdit();
    };

    return (
        <div className="bg-background min-h-screen">
        <main className="container py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
                <h1 className="text-2xl font-semibold text-subtitle flex items-baseline gap-2">
                    Mes matières
                    <span className="font-content text-base font-regular">B3UI</span>
                </h1>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <Button
                        variant="outline"
                        asChild
                        className="w-full sm:w-[256px] h-[56px] gap-[1.99px] rounded-lg border border-gris-10"
                    >
                        <Link href="/dashboard/subjects/new" className="flex items-center justify-center sm:justify-between gap-[1.99px] px-4">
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
                <Table<Subject>
                    data={subjects}
                    columns={columns}
                    onEdit={handleEdit}
                    onDelete={handleDeleteRequest}
                    onEditClick={openEdit}
                    editableRows={false}
                    className="bg-white"
                />
            </div>

            <Modal
                open={!!editModal}
                onClose={closeEdit}
                title="Modifier la matière"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block font-content text-sm text-quaternary-light mb-1">
                            Nom de la matière
                        </label>
                        <Input
                            type="text"
                            value={editForm?.name ?? ""}
                            onChange={(e) => setEditForm((p) => (p ? { ...p, name: e.target.value } : p))}
                        />
                    </div>

                    <div>
                        <label className="block font-content text-sm text-quaternary-light mb-1">
                            Nom de l’intervenant
                        </label>
                        <Input
                            type="text"
                            value={editForm?.instructorName ?? ""}
                            onChange={(e) =>
                                setEditForm((p) => (p ? { ...p, instructorName: e.target.value } : p))
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-content text-sm text-quaternary-light mb-1">
                            Email de l’intervenant
                        </label>
                        <Input
                            type="email"
                            value={editForm?.instructorEmail ?? ""}
                            onChange={(e) =>
                                setEditForm((p) => (p ? { ...p, instructorEmail: e.target.value } : p))
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-content text-sm text-quaternary-light mb-1">
                            Date du premier cours
                        </label>
                        <Input
                            type="date"
                            value={editForm?.firstCourseDate ?? ""}
                            onChange={(e) =>
                                setEditForm((p) => (p ? { ...p, firstCourseDate: e.target.value } : p))
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-content text-sm text-quaternary-light mb-1">
                            Date du dernier cours
                        </label>
                        <Input
                            type="date"
                            value={editForm?.lastCourseDate ?? ""}
                            onChange={(e) =>
                                setEditForm((p) => (p ? { ...p, lastCourseDate: e.target.value } : p))
                            }
                        />
                    </div>

                    <div className="mt-6 flex gap-6 items-center">
                        <button
                            className="inline-flex items-center justify-center gap-3 w-[280px] h-[56px] rounded-[8px] bg-yellow-300 hover:bg-yellow-400 text-content px-6"
                            onClick={handleEditSubmit}
                            title="Modifier la matière"
                        >
                            Modifier la matière
                            <MoveUpRight className="w-4 h-4"/>
                        </button>
                    </div>
                </div>
            </Modal>

            <Modal
                open={!!pendingDelete}
                onClose={() => setPendingDelete(null)}
                title="Supprimer cette matière ?"
            >
                <p className="font-content text-base text-content/80">
                    Cette action est irréversible. La matière et toutes ses<br></br> informations associées seront définitivement<br></br> supprimées. Voulez-vous vraiment continuer ?
                </p>

                <div className="mt-8 flex gap-6 items-center">
                    <button
                        className="inline-flex items-center justify-center gap-3 w-[280px] h-[56px] rounded-[8px] bg-secondary-dark hover:bg-secondary-light border border-solid border-secondary-dark text-content px-6"
                        onClick={() => {
                            if (pendingDelete) {
                                setSubjects((prev) => prev.filter((_, i) => i !== pendingDelete.index));
                            }
                            setPendingDelete(null);
                        }}
                        title="Supprimer la matière"
                    >
                    Supprimer la matière
                    <MoveUpRight/>
                    </button>
                    <button
                        className="inline-flex items-center justify-center gap-3 h-[56px] px-6 rounded-[8px] bg-transparent text-content hover:bg-gris-10"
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