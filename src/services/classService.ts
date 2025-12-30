import { httpClientPrivate } from "@/lib/axios/clients";
import { ClassDetails } from "@/types/class";

export const classService = {
  async getAllClasses(): Promise<ClassDetails[]> {
    const response = await httpClientPrivate.get<ClassDetails[]>("/classes");
    return response.data;
  },

  async getActiveClasses(): Promise<ClassDetails[]> {
    const response = await httpClientPrivate.get<ClassDetails[]>("/classes?is_active=true");
    return response.data;
  },

  async getArchivedClasses(): Promise<ClassDetails[]> {
    const response = await httpClientPrivate.get<ClassDetails[]>("/classes?is_active=false");
    return response.data;
  },

  async getClassById(id: number): Promise<ClassDetails> {
    const response = await httpClientPrivate.get<ClassDetails>(`/classes/${id}`);
    return response.data;
  },

  async createClass(data: Partial<ClassDetails>): Promise<ClassDetails> {
    const response = await httpClientPrivate.post<ClassDetails>("/classes", data);
    return response.data;
  },

  async updateClass(id: number, data: Partial<ClassDetails>): Promise<ClassDetails> {
    const response = await httpClientPrivate.put<ClassDetails>(`/classes/${id}`, data);
    return response.data;
  },

  async deleteClass(id: number): Promise<void> {
    await httpClientPrivate.delete(`/classes/${id}`);
  },

  async archiveClass(id: number): Promise<ClassDetails> {
    const response = await httpClientPrivate.patch<ClassDetails>(`/classes/${id}/archive`);
    return response.data;
  },
};

