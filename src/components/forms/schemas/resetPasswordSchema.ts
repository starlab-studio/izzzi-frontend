import * as z from "zod";

export const resetPasswordSchema = z
  .object({
    password: z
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
      )
      .regex(/(?=.*\d)/, "Le mot de passe doit contenir au moins un chiffre")
      .regex(
        /(?=.*[\W_])/,
        "Le mot de passe doit contenir au moins un caractère spécial"
      ),
    confirmPassword: z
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
      )
      .regex(/(?=.*\d)/, "Le mot de passe doit contenir au moins un chiffre")
      .regex(
        /(?=.*[\W_])/,
        "Le mot de passe doit contenir au moins un caractère spécial"
      ),
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: "custom",
        message: "Les mots de passe ne correspondent pas.",
        path: ["confirmPassword"],
      });
    }
  });

export type ResetPasswordFormDataType = z.infer<typeof resetPasswordSchema>;
