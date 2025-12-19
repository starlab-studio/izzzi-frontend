import * as z from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const subjectModalSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom de la matière est requis")
    .min(2, "Le nom de la matière doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  instructorName: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || val.length >= 2,
      { message: "Le nom de l'intervenant doit contenir au moins 2 caractères" }
    ),
  instructorEmail: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || emailRegex.test(val),
      { message: "Veuillez entrer une adresse mail valide" }
    ),
  firstCourseDate: z
    .string()
    .optional()
    .or(z.literal("")),
  lastCourseDate: z
    .string()
    .optional()
    .or(z.literal("")),
});

export type SubjectModalFormData = z.infer<typeof subjectModalSchema>;

