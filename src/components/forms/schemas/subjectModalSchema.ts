import * as z from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;

export const subjectModalSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom de la matière est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  teacherFirstName: z
    .string()
    .min(1, "Le prénom de l'intervenant est requis")
    .max(100, "Le prénom ne peut pas dépasser 100 caractères")
    .trim(),
  teacherLastName: z
    .string()
    .min(1, "Le nom de l'intervenant est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  teacherEmail: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || emailRegex.test(val),
      { message: "Veuillez entrer une adresse mail valide" }
    ),
  startDate: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || dateRegex.test(val),
      { message: "Format de date invalide (JJ/MM/AAAA requis)" }
    ),
  endDate: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || dateRegex.test(val),
      { message: "Format de date invalide (JJ/MM/AAAA requis)" }
    ),
});

export type SubjectModalFormData = z.infer<typeof subjectModalSchema>;

