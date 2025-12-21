export interface Subject {
    id: string;
    name: string;
    instructorName?: string | null;
    instructorEmail?: string | null;
    firstCourseDate?: string | null;
    lastCourseDate?: string | null;
}