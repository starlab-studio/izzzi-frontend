import { Subject } from "@/types/subject";
import type { ParseResult } from "papaparse";

const columnMap: Record<string, keyof Subject> = {
    name: "name",
    subject_name: "name",
    instructorName: "instructorName",
    instructor_name: "instructorName",
    instructorEmail: "instructorEmail",
    instructor_email: "instructorEmail",
    firstCourseDate: "firstCourseDate",
    first_course_date: "firstCourseDate",
    lastCourseDate: "lastCourseDate",
    last_course_date: "lastCourseDate",
};

export async function parseSubjectsCSV(file: File): Promise<Subject[]> {
    if (typeof window === "undefined") {
        throw new Error("parseSubjectsCSV can only be used in the browser");
    }
    
    const Papa = (await import("papaparse")).default;
    
    return new Promise((resolve, reject) => {
        Papa.parse<Record<string, string>>(file, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (h: string) => h.trim(),
        complete: (results: ParseResult<Record<string, string>>) => {
            try {
            const subjects: Subject[] = results.data
                .filter((row: Record<string, string>) => !!row && Object.keys(row).length > 0)
                .map((row: Record<string, string>) => {
                const subject: Subject = { id: "", name: "" };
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
                .filter((s: Subject) => s.name);
            resolve(subjects);
            } catch (err) {
            reject(err);
            }
        },
        error: (error: Error) => reject(error),
        });
    });
}

export function validateSubjects(rows: Subject[]): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    rows.forEach((s, i) => {
        if (!s.name) errors.push(`Ligne ${i + 1}: 'name' est requis`);
        if (s.instructorEmail && !/^\S+@\S+\.\S+$/.test(s.instructorEmail))
        errors.push(`Ligne ${i + 1}: email de l'intervenant invalide`);
        const checkDate = (d?: string | null) => !d || /^\d{4}-\d{2}-\d{2}$/.test(d);
        if (!checkDate(s.firstCourseDate)) errors.push(`Ligne ${i + 1}: 'firstCourseDate' doit être au format YYYY-MM-DD`);
        if (!checkDate(s.lastCourseDate)) errors.push(`Ligne ${i + 1}: 'lastCourseDate' doit être au format YYYY-MM-DD`);
        
        if (s.firstCourseDate && s.lastCourseDate) {
            const firstDate = new Date(s.firstCourseDate);
            const lastDate = new Date(s.lastCourseDate);
            
            if (isNaN(firstDate.getTime())) {
                errors.push(`Ligne ${i + 1}: 'firstCourseDate' n'est pas une date valide`);
            } else if (isNaN(lastDate.getTime())) {
                errors.push(`Ligne ${i + 1}: 'lastCourseDate' n'est pas une date valide`);
            } else if (firstDate > lastDate) {
                errors.push(`Ligne ${i + 1}: 'firstCourseDate' (${s.firstCourseDate}) doit être antérieure ou égale à 'lastCourseDate' (${s.lastCourseDate})`);
            }
        }
    });
    return { valid: errors.length === 0, errors };
}

export function makeSubjectsCsvTemplate(): string {
    return [
        ["subject_name", "instructor_name", "instructor_email", "first_course_date", "last_course_date"].join(","),
        ["Programmation Web", "Jean Dupont", "jean.dupont@example.com", "2025-01-10", "2025-06-30"].join(","),
        ["Base de données", "Marie Martin", "marie.martin@example.com", "2025-02-01", "2025-06-30"].join(","),
        ["Algorithmique", "Pierre Dubois", "pierre.dubois@example.com", "2025-01-15", ""].join(","),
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