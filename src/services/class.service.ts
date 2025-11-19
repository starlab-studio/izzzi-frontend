import { httpClientPrivate } from "@/lib/axios/clients";
import { CreateClassRequest, CreateClassResponse, ClassListResponse } from "@/types/class";

export class ClassService {
  static async createClass(data: CreateClassRequest): Promise<CreateClassResponse> {
    const response = await httpClientPrivate.post("/classes", data);
    return response.data;
  }

  static async getClasses(): Promise<ClassListResponse> {
    const response = await httpClientPrivate.get("/classes");
    return response.data;
  }

  static async getClassById(id: string) {
    const response = await httpClientPrivate.get(`/classes/${id}`);
    return response.data;
  }

  static async updateClass(id: string, data: Partial<CreateClassRequest>) {
    const response = await httpClientPrivate.put(`/classes/${id}`, data);
    return response.data;
  }

  static async deleteClass(id: string) {
    const response = await httpClientPrivate.delete(`/classes/${id}`);
    return response.data;
  }
}
