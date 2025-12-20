import * as z from "zod";

export const quizFormSchema = z.object({
  title: z
    .string()
    .min(1, "Le titre est requis")
    .max(255, "Le titre est trop long")
    .trim(),
  type: z.enum(["during_course", "after_course"]),
  questions: z
    .array(
      z.object({
        text: z
          .string()
          .min(1, "Le texte de la question est requis")
          .max(500, "Le texte de la question est trop long")
          .trim(),
        type: z.enum(["text", "single_choice", "multiple_choice", "rating"]),
        options: z
          .array(
            z.object({
              id: z.string(),
              label: z
                .string()
                .min(1, "Le label est requis")
                .max(200, "Le label est trop long"),
              value: z
                .string()
                .min(1, "La valeur est requise")
                .max(200, "La valeur est trop longue"),
            })
          )
          .optional(),
        orderIndex: z.number(),
        isRequired: z.boolean(),
        category: z.enum(["global", "course", "instructor"]),
      })
      .refine(
        (data) => {
          if (data.type === "single_choice" || data.type === "multiple_choice") {
            return data.options && data.options.length >= 2;
          }
          return true;
        },
        {
          message: "Au moins 2 options sont requises pour ce type de question",
          path: ["options"],
        }
      )
    )
    .min(1, "Au moins une question est requise"),
});

export type QuizFormData = z.infer<typeof quizFormSchema>;

