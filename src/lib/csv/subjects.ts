import Papa from "papaparse";
import { Subject } from "@/types/subject";

const columnMap: Record<string, keyof Subject> = {
    name: "name",
    "nom de la matière": "name",
    nom_matiere: "name",
    instructorName: "instructorName",
    "nom de l'intervenant": "instructorName",
    nom_intervenant: "instructorName",
    instructorEmail: "instructorEmail",
    "email de l'intervenant": "instructorEmail",
    email_intervenant: "instructorEmail",
    firstCourseDate: "firstCourseDate",
    "date du premier cours": "firstCourseDate",
    premier_cours: "firstCourseDate",
    lastCourseDate: "lastCourseDate",
    "date du dernier cours": "lastCourseDate",
    dernier_cours: "lastCourseDate",
};

export async function parseSubjectsCSV(file: File): Promise<Subject[]> {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (h) => h.trim(),
        complete: (results) => {
            try {
            const subjects: Subject[] = results.data
                .filter((row: any) => !!row && Object.keys(row).length > 0)
                .map((row: any) => {
                const subject: Subject = { name: "" };
                for (const [key, value] of Object.entries(row)) {
                    const normalizedKey = key.trim().toLowerCase();
                    const mapped = Object.keys(columnMap).find(
                    (k) => k.toLowerCase() === normalizedKey
                    );
                    if (mapped) {
                    const field = columnMap[mapped];
                    (subject as any)[field] = String(value || "").trim();
                    }
                }
                return subject;
                })
                .filter((s) => s.name);
            resolve(subjects);
            } catch (err) {
            reject(err);
            }
        },
        error: (error) => reject(error),
        });
    });
}

export function validateSubjects(rows: Subject[]): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    rows.forEach((s, i) => {
        if (!s.name) errors.push(`Ligne ${i + 1}: 'name' est requis`);
        if (s.instructorEmail && !/^\S+@\S+\.\S+$/.test(s.instructorEmail))
        errors.push(`Ligne ${i + 1}: email de l'intervenant invalide`);
        const checkDate = (d?: string) => !d || /^\d{4}-\d{2}-\d{2}$/.test(d);
        if (!checkDate(s.firstCourseDate)) errors.push(`Ligne ${i + 1}: 'firstCourseDate' doit être au format YYYY-MM-DD`);
        if (!checkDate(s.lastCourseDate)) errors.push(`Ligne ${i + 1}: 'lastCourseDate' doit être au format YYYY-MM-DD`);
    });
    return { valid: errors.length === 0, errors };
}

export function makeSubjectsCsvTemplate(): string {
    return [
        ["name", "instructorName", "instructorEmail", "firstCourseDate", "lastCourseDate"].join(","),
        ["Mathématiques", "Dr Euler", "euler@example.com", "2025-01-10", "2025-06-30"].join(","),
        ["Physique", "Marie Curie", "curie@example.com", "2025-02-01", ""].join(","),
    ].join("\n");
}

export function downloadCsvTemplate(filename = "subject-template.csv") {
    const csv = makeSubjectsCsvTemplate();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}