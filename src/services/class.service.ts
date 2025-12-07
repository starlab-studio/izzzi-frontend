import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";
import {
  CreateClassRequest,
  CreateClassResponse,
  ClassListResponse,
  ClassDetails,
  UpdateClassRequest,
} from "@/types/class";

export type ArchiveClassResponse = {
  success: boolean;
  message?: string;
};

export type ExportClassResponse = {
  success: boolean;
  pdfUrl?: string;
  message?: string;
};

export const ClassService = {
  getClasses: async (): Promise<ClassListResponse> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.CLASSES);
      // return response.data;
      
      // TODO: Implement in backend - GET /classes
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching classes: ${error}`);
      throw error;
    }
  },

  // Get archived classes
  getArchivedClasses: async (): Promise<ClassListResponse> => {
    try {
      // const response = await httpClientPrivate.get(`${ApiRoutes.CLASSES}?archived=true`);
      // return response.data;
      
      // TODO: Implement in backend - GET /classes?archived=true
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching archived classes: ${error}`);
      throw error;
    }
  },

  // Get class by ID
  getClassById: async (id: string): Promise<ClassDetails> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.CLASS_BY_ID(id));
      // return response.data;
      
      // TODO: Implement in backend - GET /classes/:id
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error fetching class ${id}: ${error}`);
      throw error;
    }
  },

  createClass: async (data: CreateClassRequest, organizationId: string): Promise<CreateClassResponse> => {
    try {
      const backendData = {
        name: data.className,
        numberOfStudents: data.studentCount,
        studentEmails: data.studentEmails,
        description: data.description ?? null,
      };
      
      const response = await httpClientPrivate.post<CreateClassResponse>(
        `/v1/organizations/${organizationId}/classes`,
        backendData
      );
      return response.data;
    } catch (error) {
      console.error(`Error creating class: ${error}`);
      throw error;
    }
  },

  // Update class
  updateClass: async (id: string, data: UpdateClassRequest): Promise<CreateClassResponse> => {
    try {
      // const response = await httpClientPrivate.put(ApiRoutes.CLASS_BY_ID(id), data);
      // return response.data;
      
      // TODO: Implement in backend - PUT /classes/:id
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error updating class ${id}: ${error}`);
      throw error;
    }
  },

  // Archive class
  archiveClass: async (id: string): Promise<ArchiveClassResponse> => {
    try {
      // const response = await httpClientPrivate.post(ApiRoutes.CLASS_ARCHIVE(id));
      // return response.data;
      
      // TODO: Implement in backend - POST /classes/:id/archive
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error archiving class ${id}: ${error}`);
      throw error;
    }
  },

  // Export class as PDF
  exportClass: async (id: string): Promise<ExportClassResponse> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.CLASS_EXPORT(id), {
      //   responseType: 'blob',
      // });
      // return response.data;
      
      // TODO: Implement in backend - GET /classes/:id/export
      throw new Error("Backend not implemented yet");
    } catch (error) {
      console.error(`Error exporting class ${id}: ${error}`);
      throw error;
    }
  },
};
