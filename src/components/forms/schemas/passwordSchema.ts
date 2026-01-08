import * as z from "zod";

export const passwordSchema = z
  .object({
    oldPassword: z
      .string()
      .min(1, "L'ancien mot de passe est requis"),
    newPassword: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères")
      .max(64, "Le mot de passe ne peut pas dépasser 64 caractères")
      .regex(
        /(?=.*[A-Z])/,
        "Le mot de passe doit contenir au moins une lettre majuscule"
      )
      .regex(
        /(?=.*[a-z])/,
        "Le mot de passe doit contenir au moins une lettre minuscule"
      ),
    confirmPassword: z.string().min(1, "La confirmation du mot de passe est requise"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  })
  .refine((data) => data.oldPassword !== data.newPassword, {
    message: "Le nouveau mot de passe doit être différent de l'ancien",
    path: ["newPassword"],
  });

export type PasswordFormData = z.infer<typeof passwordSchema>;

