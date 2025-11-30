"use client";

import CsvImport from "@/components/common/CsvImport";
import { Column } from "@/components/ui/table";
import { Subject } from "@/types/subject";
import { parseSubjectsCSV, validateSubjects, downloadCsvTemplate } from "@/lib/csv/subjects";

const subjectColumns: Column<Subject>[] = [
    { key: "name", label: "Subject name", editable: true },
    { key: "instructorName", label: "Instructor", editable: true },
    { key: "instructorEmail", label: "Instructor email", editable: true },
    { key: "firstCourseDate", label: "First course date", editable: true },
    { key: "lastCourseDate", label: "Last course date", editable: true },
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