import { z } from "zod";

export const invitationModalSchema = z.object({
  email: z.email("Veuillez saisir une adresse email valide"),
  role: z.string().min(1, "Le rôle est requis"),
});

export type InvitationModalFormData = z.infer<typeof invitationModalSchema>;
