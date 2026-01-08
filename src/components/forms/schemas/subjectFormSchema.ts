import { z } from "zod";

export const formSchema = z.object({
    name: z
        .string()
        .min(1, "Le nom de la matière est requis.")
        .min(2, "Le nom de la matière doit contenir au moins 2 caractères.")
        .max(100, "Le nom de la matière ne peut pas dépasser 100 caractères."),
    instructorName: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((val) => !val || val.length >= 2, {
            message: "Le nom de l'intervenant doit contenir au moins 2 caractères."
        }),
    instructorEmail: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((val) => !val || z.string().email().safeParse(val).success, {
            message: "L'email doit être valide."
        }),
    firstCourseDate: z.string().optional().or(z.literal("")),
    lastCourseDate: z.string().optional().or(z.literal(""))
}).refine((data) => {
    // Validate date format if provided
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (data.firstCourseDate && !dateRegex.test(data.firstCourseDate)) {
        return false;
    }
    if (data.lastCourseDate && !dateRegex.test(data.lastCourseDate)) {
        return false;
    }
    return true;
}, {
    message: "Les dates doivent être au format YYYY-MM-DD",
    path: ["firstCourseDate"]
}).refine((data) => {
    // Validate date consistency: firstCourseDate must be before or equal to lastCourseDate
    if (data.firstCourseDate && data.lastCourseDate) {
        const firstDate = new Date(data.firstCourseDate);
        const lastDate = new Date(data.lastCourseDate);
        
        // Check if dates are valid
        if (isNaN(firstDate.getTime()) || isNaN(lastDate.getTime())) {
            return true; // Format validation will catch this
        }
        
        // Check if firstDate is before or equal to lastDate
        return firstDate <= lastDate;
    }
    return true;
}, {
    message: "La date de début doit être antérieure ou égale à la date de fin",
    path: ["lastCourseDate"]
});

export type FormData = z.infer<typeof formSchema>;