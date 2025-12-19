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
  getClasses: async (organizationId: string, archived?: boolean): Promise<ClassListResponse> => {
    try {
      const url = archived !== undefined
        ? `${ApiRoutes.ORGANIZATION_CLASSES(organizationId)}?archived=${archived}`
        : ApiRoutes.ORGANIZATION_CLASSES(organizationId);
      const response = await httpClientPrivate.get<ClassListResponse>(url);
      return response.data;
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
      console.log("Fetching archived classes");
      return {
        success: true,
        data: [],
        errors: [],
      };
    } catch (error) {
      console.error(`Error fetching archived classes: ${error}`);
      throw error;
    }
  },

  // Get class by ID - returns ClassDetails format
  getClassById: async (classId: string, organizationId: string): Promise<{ success: boolean; data: ClassDetails }> => {
    try {
      const response = await httpClientPrivate.get<{ success: boolean; data: ClassDetails }>(
        ApiRoutes.ORGANIZATION_CLASS_BY_ID(organizationId, classId)
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching class ${classId}: ${error}`);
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
        ApiRoutes.ORGANIZATION_CLASSES(organizationId),
        backendData
      );
      return response.data;
    } catch (error) {
      console.error(`Error creating class: ${error}`);
      throw error;
    }
  },

  updateClass: async (
    classId: string,
    organizationId: string,
    data: UpdateClassRequest
  ): Promise<CreateClassResponse> => {
    try {
      const backendData = {
        name: data.className,
        numberOfStudents: data.studentCount,
        studentEmails: data.studentEmails,
          description: data.description ?? null,
      };

      const response = await httpClientPrivate.put<CreateClassResponse>(
        ApiRoutes.ORGANIZATION_CLASS_BY_ID(organizationId, classId),
        backendData
      );
      return response.data;
    } catch (error) {
      console.error(`Error updating class ${classId}: ${error}`);
      throw error;
    }
  },

  archiveClass: async (
    classId: string,
    organizationId: string
  ): Promise<CreateClassResponse> => {
    try {
      const response = await httpClientPrivate.post<CreateClassResponse>(
        ApiRoutes.ORGANIZATION_CLASS_ARCHIVE(organizationId, classId)
      );
      return response.data;
    } catch (error) {
      console.error(`Error archiving class ${classId}: ${error}`);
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
      console.log("Exporting class:", id);
      return {
        success: true,
        pdfUrl: "https://www.google.com",
      };
      // TODO: Implement in backend - GET /classes/:id/export
    } catch (error) {
      console.error(`Error exporting class ${id}: ${error}`);
      throw error;
    }
  },
};
