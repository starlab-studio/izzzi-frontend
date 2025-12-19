import * as z from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const subjectModalSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom de la matière est requis")
    .min(2, "Le nom de la matière doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  instructorName: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || val.length >= 2,
      { message: "Le nom de l'intervenant doit contenir au moins 2 caractères" }
    ),
  instructorEmail: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || emailRegex.test(val),
      { message: "Veuillez entrer une adresse mail valide" }
    ),
  firstCourseDate: z
    .string()
    .optional()
    .or(z.literal("")),
  lastCourseDate: z
    .string()
    .optional()
    .or(z.literal("")),
}).refine((data) => {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (data.firstCourseDate && !dateRegex.test(data.firstCourseDate)) {
    return false;
  }
  if (data.lastCourseDate && !dateRegex.test(data.lastCourseDate)) {
    return false;
  }
  return true;
}, {
  message: "Les dates doivent être au format YYYY-MM-DD",
  path: ["firstCourseDate"]
}).refine((data) => {
  if (data.firstCourseDate && data.lastCourseDate) {
    const firstDate = new Date(data.firstCourseDate);
    const lastDate = new Date(data.lastCourseDate);
    
    if (isNaN(firstDate.getTime()) || isNaN(lastDate.getTime())) {
      return true;
    }
    
    return firstDate <= lastDate;
  }
  return true;
}, {
  message: "La date de début doit être antérieure ou égale à la date de fin",
  path: ["lastCourseDate"]
});

export type SubjectModalFormData = z.infer<typeof subjectModalSchema>;

