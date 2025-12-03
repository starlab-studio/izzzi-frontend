import * as z from "zod";

export const messageModalSchema = z.object({
  subject: z
    .string()
    .min(1, "L'objet du message est requis")
    .max(200, "L'objet ne peut pas dépasser 200 caractères")
    .trim(),
  message: z
    .string()
    .min(1, "Le message est requis")
    .max(5000, "Le message ne peut pas dépasser 5000 caractères")
    .trim(),
});

export type MessageModalFormData = z.infer<typeof messageModalSchema>;
