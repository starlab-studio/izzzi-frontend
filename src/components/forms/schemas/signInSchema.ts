import * as z from "zod";

export const signInSchema = z.object({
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
