import * as z from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const classModalSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom de la classe est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  studentsCount: z
    .string()
    .min(1, "Le nombre d'étudiants est requis")
    .refine(
      (val) => {
        const num = parseInt(val, 10);
        return !isNaN(num) && num > 0;
      },
      { message: "Le nombre d'étudiants doit être un nombre positif" }
    ),
  studentEmails: z
    .string()
    .min(1, "Au moins une adresse mail est requise")
    .refine(
      (val) => {
        const emails = val.split(";").map((email) => email.trim()).filter(Boolean);
        if (emails.length === 0) return false;
        return emails.every((email) => emailRegex.test(email));
      },
      { message: "Veuillez entrer des adresses mail valides séparées par un point-virgule (;)" }
    ),
  description: z
    .string()
    .max(500, "La description ne peut pas dépasser 500 caractères")
    .trim()
    .optional()
    .or(z.literal("")),
});

export type ClassModalFormData = z.infer<typeof classModalSchema>;

