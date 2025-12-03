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
});

export type FormData = z.infer<typeof formSchema>;