import { Class, ClassDetails } from "@/types/class";

export function classToClassDetails(cls: Class): ClassDetails {
  return {
    id: cls.id,
    name: cls.name,
    code: cls.code,
    description: cls.description,
    studentsCount: cls.numberOfStudents,
    studentEmails: cls.studentEmails,
    subjects: [],
    plan: "izzzi",
    trialEndsAt: null,
    createdAt: cls.createdAt || new Date().toISOString(),
    updatedAt: cls.updatedAt || new Date().toISOString(),
  };
}
