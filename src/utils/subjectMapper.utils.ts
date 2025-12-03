import { SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { CreateSubjectRequest, UpdateSubjectRequest } from "@/services/subject.service";

/**
 * Converts date from DD/MM/YYYY format to ISO string
 */
const formatDateToISO = (dateStr: string): string => {
  if (!dateStr) return "";
  const [day, month, year] = dateStr.split("/");
  return `${year}-${month}-${day}`;
};

export const mapSubjectModalToCreateRequest = (
  data: SubjectModalFormData,
  classId: string,
  teacherId: string // This should come from teacher creation/selection
): CreateSubjectRequest => {
  return {
    name: data.name,
    teacherId,
    startDate: data.startDate ? formatDateToISO(data.startDate) : "",
    endDate: data.endDate ? formatDateToISO(data.endDate) : "",
    classId,
  };
};

/**
 * Maps SubjectModalFormData to UpdateSubjectRequest for API calls
 */
export const mapSubjectModalToUpdateRequest = (
  data: SubjectModalFormData,
  teacherId: string
): UpdateSubjectRequest => {
  return {
    name: data.name,
    teacherId,
    startDate: data.startDate ? formatDateToISO(data.startDate) : undefined,
    endDate: data.endDate ? formatDateToISO(data.endDate) : undefined,
  };
};

