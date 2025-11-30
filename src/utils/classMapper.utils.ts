import { ClassModalFormData } from "@/components/forms/schemas/classModalSchema";
import { CreateClassRequest, UpdateClassRequest } from "@/types/class";


export const mapClassModalToCreateRequest = (
  data: ClassModalFormData
): CreateClassRequest => {
  return {
    className: data.name,
    studentCount: parseInt(data.studentsCount, 10),
    studentEmails: data.studentEmails,
    description: data.description || undefined,
  };
};


export const mapClassModalToUpdateRequest = (
  data: ClassModalFormData
): UpdateClassRequest => {
  return {
    className: data.name,
    studentCount: parseInt(data.studentsCount, 10),
    studentEmails: data.studentEmails,
    description: data.description || undefined,
  };
};
