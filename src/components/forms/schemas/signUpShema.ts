import * as z from "zod";

export const signUpBaseSchema = z.object({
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
  password: z
    .string()
    .min(12, "Le mot de passe doit contenir au moins 12 caractères")
    .max(64, "Le mot de passe ne peut pas dépasser 64 caractères")
    .regex(
      /(?=.*[A-Z])/,
      "Le mot de passe doit contenir au moins une lettre majuscule"
    )
    .regex(
      /(?=.*[a-z])/,
      "Le mot de passe doit contenir au moins une lettre minuscule"
    )
    .regex(/(?=.*\d)/, "Le mot de passe doit contenir au moins un chiffre")
    .regex(
      /(?=.*[\W_])/,
      "Le mot de passe doit contenir au moins un caractère spécial"
    ),
});

export const signUpAdminSchema = signUpBaseSchema.extend({
  organization: z
    .string()
    .min(2, "Le nom de l'établissement doit contenir au moins 2 caractères")
    .max(50, "Le nom de l'établissement doit contenir au plus 50 caractères")
    .regex(
      /^[A-Za-z0-9À-ÖØ-öø-ÿ&'\-\s]+$/,
      "Le nom de l'établissement ne peut contenir que des lettres, des chiffres, des espaces, des tirets (-) et le symbole &."
    ),
});
