import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import { Subject, FormType } from "@/types/class";

export type CreateSubjectRequest = {
  name: string;
  teacherId: string;
  startDate: string;
  endDate: string;
  classId: string;
};

export type UpdateSubjectRequest = Partial<CreateSubjectRequest>;

export type CreateSubjectResponse = {
  success: boolean;
  subject?: Subject;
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
  // Get subjects by class ID
  getSubjectsByClass: async (classId: string): Promise<Subject[]> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.SUBJECT_BY_CLASS(classId));
      // return response.data;
      
      // TODO: Implement in backend - GET /classes/:classId/subjects
      console.log("Fetching subjects for class:", classId);
      return [];
    } catch (error) {
      console.error(`Error fetching subjects for class ${classId}: ${error}`);
      throw error;
    }
  },

  // Create subject
  createSubject: async (data: CreateSubjectRequest): Promise<CreateSubjectResponse> => {
    try {
      // const response = await httpClientPrivate.post(ApiRoutes.SUBJECTS, data);
      // return response.data;
      
      // TODO: Implement in backend - POST /subjects
      console.log("Creating subject:", data);
      return { success: true };
    } catch (error) {
      console.error(`Error creating subject: ${error}`);
      throw error;
    }
  },

  // Update subject
  updateSubject: async (id: string, data: UpdateSubjectRequest): Promise<CreateSubjectResponse> => {
    try {
      // const response = await httpClientPrivate.put(ApiRoutes.SUBJECT_BY_ID(id), data);
      // return response.data;
      
      // TODO: Implement in backend - PUT /subjects/:id
      console.log("Updating subject:", id, data);
      return { success: true };
    } catch (error) {
      console.error(`Error updating subject ${id}: ${error}`);
      throw error;
    }
  },

  // Delete subject
  deleteSubject: async (id: string): Promise<{ success: boolean; message?: string }> => {
    try {
      // const response = await httpClientPrivate.delete(ApiRoutes.SUBJECT_BY_ID(id));
      // return response.data;
      
      // TODO: Implement in backend - DELETE /subjects/:id
      console.log("Deleting subject:", id);
      return { success: true };
    } catch (error) {
      console.error(`Error deleting subject ${id}: ${error}`);
      throw error;
    }
  },

  // Choose form type for subject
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

  // Modify form type for subject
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

  // Get available form types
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
};
