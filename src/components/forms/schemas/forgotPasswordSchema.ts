import * as z from "zod";

export const forgotPasswordSchema = z.object({
  email: z.email("L'adresse mail n'est pas valide"),
});

export type ForgotPasswordFormDataType = z.infer<typeof forgotPasswordSchema>;
