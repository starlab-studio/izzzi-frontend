import * as z from "zod";

export const profileSchema = z.object({
  firstName: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères")
    .max(50, "Le prénom doit contenir au plus 50 caractères")
    .regex(
      /^[A-Za-zÀ-ÖØ-öø-ÿ'-\s]+$/,
      "Le prénom ne peut contenir que des lettres."
    ),
  lastName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom doit contenir au plus 50 caractères")
    .regex(
      /^[A-Za-zÀ-ÖØ-öø-ÿ'-\s]+$/,
      "Le nom ne peut contenir que des lettres"
    ),
  email: z.email("L'adresse mail n'est pas valide"),
  organization: z
    .string()
    .min(2, "Le nom de l'établissement doit contenir au moins 2 caractères")
    .max(255, "Le nom de l'établissement doit contenir au plus 255 caractères")
    .regex(
      /^[A-Za-z0-9À-ÖØ-öø-ÿ&'\-\s]+$/,
      "Le nom de l'établissement ne peut contenir que des lettres, des chiffres, des espaces, des tirets (-) et le symbole &."
    )
    .optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
