import { httpClientPrivate } from "@/lib/axios/clients";
import { Class } from "@/types/class";

export const classService = {
  async getAllClasses(): Promise<Class[]> {
    const response = await httpClientPrivate.get<Class[]>("/classes");
    return response.data;
  },

  async getActiveClasses(): Promise<Class[]> {
    const response = await httpClientPrivate.get<Class[]>("/classes?is_active=true");
    return response.data;
  },

  async getArchivedClasses(): Promise<Class[]> {
    const response = await httpClientPrivate.get<Class[]>("/classes?is_active=false");
    return response.data;
  },

  async getClassById(id: number): Promise<Class> {
    const response = await httpClientPrivate.get<Class>(`/classes/${id}`);
    return response.data;
  },

  async createClass(data: Partial<Class>): Promise<Class> {
    const response = await httpClientPrivate.post<Class>("/classes", data);
    return response.data;
  },

  async updateClass(id: number, data: Partial<Class>): Promise<Class> {
    const response = await httpClientPrivate.put<Class>(`/classes/${id}`, data);
    return response.data;
  },

  async deleteClass(id: number): Promise<void> {
    await httpClientPrivate.delete(`/classes/${id}`);
  },

  async archiveClass(id: number): Promise<Class> {
    const response = await httpClientPrivate.patch<Class>(`/classes/${id}/archive`);
    return response.data;
  },
};

