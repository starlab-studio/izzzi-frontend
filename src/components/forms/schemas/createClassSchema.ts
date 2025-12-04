import * as z from "zod";

export const createClassSchema = z.object({
  className: z
    .string()
    .min(1, "Le nom de la classe doit contenir au moins 1 caractères")
    .max(100, "Le nom de la classe ne peut pas dépasser 100 caractères")
    .regex(
      /^[A-Za-z0-9À-ÖØ-öø-ÿ'-\s]+$/,
      "Le nom de la classe ne peut contenir que des lettres, des chiffres, des espaces, des tirets (-) et des apostrophes."
    ),
  studentCount: z.coerce
    .number("Le nombre d'étudiants doit être un nombre")
    .int("Le nombre d'étudiants doit être un nombre entier")
    .min(1, "Le nombre d'étudiants doit être au moins 1")
    .max(1000, "Le nombre d'étudiants ne peut pas dépasser 1000"),
  studentEmails: z
    .string()
    .min(1, "Au moins une adresse email est requise")
    .refine(
      (emails) => {
        const emailList = emails.split(";").map((email) => email.trim()).filter(Boolean);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailList.every((email) => email.length > 0 && emailRegex.test(email));
      },
      {
        message: "Les adresses email doivent être valides et séparées par un point-virgule (;)",
      }
    ),
  description: z
    .string()
    .max(500, "La description ne peut pas dépasser 500 caractères")
    .optional()
    .or(z.literal("")),
}).refine(
  (data) => {
    const emailList = data.studentEmails.split(";").map((email) => email.trim()).filter(Boolean);
    return emailList.length === data.studentCount;
  },
  {
    message: "Le nombre d'emails doit correspondre au nombre d'étudiants",
    path: ["studentEmails"], 
  }
);

export type CreateClassFormInputType = z.input<typeof createClassSchema>;
export type CreateClassFormDataType = z.output<typeof createClassSchema>;

