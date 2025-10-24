"use client";

import CsvImport from "@/components/common/CsvImport";
import { Column } from "@/components/ui/table";
import { Subject } from "@/types/subject";
import { parseSubjectsCSV, validateSubjects, downloadCsvTemplate } from "@/lib/csv/subjects";

const subjectColumns: Column<Subject>[] = [
    { key: "name", label: "Nom de la matière", editable: true },
    { key: "instructorName", label: "Intervenant", editable: true },
    { key: "instructorEmail", label: "Email", editable: true },
    { key: "firstCourseDate", label: "Premier cours", editable: true },
    { key: "lastCourseDate", label: "Dernier cours", editable: true },
];

export default function SubjectCsvImport({
    onBulkCreate,
}: {
    onBulkCreate: (rows: Subject[]) => Promise<void>;
}) {
    return (
        <CsvImport<Subject>
        onBulkCreate={onBulkCreate}
        parseCsv={parseSubjectsCSV}
        validateRows={validateSubjects}
        downloadTemplate={downloadCsvTemplate}
        columns={subjectColumns}
        labels={{
            templateButton: "Télécharger notre modèle CSV",
            importButton: "Importer un fichier CSV",
            errorsTitle: "Le CSV contient des points à corriger :",
        }}
        />
    );
}