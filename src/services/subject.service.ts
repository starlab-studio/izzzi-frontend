import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import { ClassSubjectDetails, FormType } from "@/types/class";

export type CreateSubjectRequest = {
  name: string;
  teacherId: string;
  startDate: string;
  endDate: string;
  classId: string;
};

import { Subject } from "@/types/subject";

export type UpdateSubjectRequest = {
  name?: string;
  instructorName?: string | null;
  instructorEmail?: string | null;
  firstCourseDate?: string | null;
  lastCourseDate?: string | null;
};

export type CreateSubjectResponse = {
  success: boolean;
  subject?: ClassSubjectDetails;
  message?: string;
};

export type ChooseFormRequest = {
  formTypeId: string;
};

export type ChooseFormResponse = {
  success: boolean;
  message?: string;
};

export const SubjectService = {
  getSubjectsByClass: async (classId: string, organizationId: string): Promise<ClassSubjectDetails[]> => {
    try {
      const response = await httpClientPrivate.get(`/subjects/class/${classId}?organizationId=${organizationId}`);
      // Backend returns { success: true, data: { subjects: [...] } }
      return response.data?.data?.subjects || [];
    } catch (error) {
      console.error(`Error fetching subjects for class ${classId}: ${error}`);
      throw error;
    }
  },

         createSubject: async (
           classId: string,
           organizationId: string,
           data: { 
             name: string; 
             instructorName?: string | null;
             instructorEmail?: string | null;
             firstCourseDate?: string | null;
             lastCourseDate?: string | null;
           }
         ): Promise<CreateSubjectResponse> => {
           try {
             const response = await httpClientPrivate.post(
               `/subjects`,
               {
                 name: data.name,
                 instructorName: data.instructorName ?? null,
                 instructorEmail: data.instructorEmail ?? null,
                 firstCourseDate: data.firstCourseDate ?? null,
                 lastCourseDate: data.lastCourseDate ?? null,
                 classId,
                 organizationId,
               }
             );
             return response.data;
           } catch (error) {
             console.error(`Error creating subject: ${error}`);
             throw error;
           }
         },

         updateSubject: async (id: string, organizationId: string, data: UpdateSubjectRequest): Promise<CreateSubjectResponse> => {
           try {
             const response = await httpClientPrivate.put(`/subjects/${id}?organizationId=${organizationId}`, data);
             return response.data;
           } catch (error) {
             console.error(`Error updating subject ${id}: ${error}`);
             throw error;
           }
         },

  deleteSubject: async (id: string, organizationId: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await httpClientPrivate.delete(`/subjects/${id}?organizationId=${organizationId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting subject ${id}: ${error}`);
      throw error;
    }
  },

  chooseForm: async (subjectId: string, data: ChooseFormRequest): Promise<ChooseFormResponse> => {
    try {
      // const response = await httpClientPrivate.post(
      //   ApiRoutes.SUBJECT_FORM_TYPE(subjectId),
      //   data
      // );
      // return response.data;
      
      // TODO: Implement in backend - POST /subjects/:id/form-type
      console.log("Choosing form for subject:", subjectId, data);
      return { success: true };
    } catch (error) {
      console.error(`Error choosing form for subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  modifyForm: async (subjectId: string, data: ChooseFormRequest): Promise<ChooseFormResponse> => {
    try {
      // const response = await httpClientPrivate.put(
      //   ApiRoutes.SUBJECT_FORM_TYPE(subjectId),
      //   data
      // );
      // return response.data;
      
      // TODO: Implement in backend - PUT /subjects/:id/form-type
      console.log("Modifying form for subject:", subjectId, data);
      return { success: true };
    } catch (error) {
      console.error(`Error modifying form for subject ${subjectId}: ${error}`);
      throw error;
    }
  },

  getFormTypes: async (): Promise<FormType[]> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.SUBJECT_FORM_TYPES);
      // return response.data;
      
      // TODO: Implement in backend - GET /subjects/form-types
      console.log("Fetching form types");
      return [];
    } catch (error) {
      console.error(`Error fetching form types: ${error}`);
      throw error;
    }
  },

  bulkCreateSubjects: async (
    classId: string,
    organizationId: string,
    subjects: { 
      name: string; 
      instructorName?: string | null;
      instructorEmail?: string | null;
      firstCourseDate?: string | null;
      lastCourseDate?: string | null;
      id?: string; // Allow id in input but remove it before sending
    }[]
  ): Promise<{ 
    success: boolean; 
    createdCount: number; 
    errors: Array<{row: number; error: string}>; 
    subjects: ClassSubjectDetails[] 
  }> => {
    try {
      // Remove id property from each subject before sending to backend
      const subjectsWithoutId = subjects.map(({ id, ...rest }) => rest);
      
      const response = await httpClientPrivate.post(
        `/subjects/bulk`,
        {
          subjects: subjectsWithoutId,
          classId,
          organizationId,
        }
      );
      // Backend returns { success: true, data: { success, createdCount, errors, subjects } }
      return response.data?.data || response.data || response;
    } catch (error) {
      console.error(`Error bulk creating subjects: ${error}`);
      throw error;
    }
  },
};
