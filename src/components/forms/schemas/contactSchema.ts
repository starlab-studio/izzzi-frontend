import * as z from "zod";

export const contactSchema = z.object({
    organization: z
        .string()
        .min(1, "Le nom de l'établissement doit contenir au moins 1 caractère")
        .max(50, "Le nom de l'établissement doit contenir au plus 50 caractères")
        .regex(
            /^[A-Za-z0-9À-ÖØ-öø-ÿ&'\-\s]+$/,
            "Le nom de l'établissement ne peut contenir que des lettres, des chiffres, des espaces, des tirets (-) et le symbole &."
        ),
    lastName: z
        .string()
        .min(2, "Le nom doit contenir au moins 2 caractères")
        .max(50, "Le nom doit contenir au plus 50 caractères")
        .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ'-\s]+$/, "Le nom ne peut contenir que des lettres"),
    firstName: z
        .string()
        .min(2, "Le prénom doit contenir au moins 2 caractères")
        .max(50, "Le prénom doit contenir au plus 50 caractères")
        .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ'-\s]+$/, "Le prénom ne peut contenir que des lettres."),
    email: z.string().email("L'adresse mail n'est pas valide"),
    phone: z
        .union([
        z
            .string()
            .regex(
            /^[+()\-.\s0-9]{7,20}$/,
            "Le téléphone doit contenir des chiffres et peut inclure +, espaces, (), -, ."
            ),
        z.literal(""),
        ]),
    approxClasses: z
        .number()
        .int("Doit être un nombre entier")
        .min(0, "Doit être positif"),
    message: z
        .string()
        .min(10, "Le message doit contenir au moins 10 caractères"),
    wantsCallback: z.boolean(),
});