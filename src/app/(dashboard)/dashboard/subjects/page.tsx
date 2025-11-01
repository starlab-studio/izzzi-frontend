"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Table, type Column } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Subject } from "@/types/subject";
import { MoveUpRight, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function ClassesPage() {
    const [subjects, setSubjects] = useState<Subject[]>([]);

    // TODO : Valider et traiter la liste des matières sélectionnées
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

    const handleDelete = (_row: Subject, index: number) => {
        setSubjects((prev) => prev.filter((_, i) => i !== index));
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
                onDelete={handleDelete}
                className="bg-white"
            />
            </div>
        </main>
        </div>
    );
}