import AppConfig from "@/constants/config";
import { httpClientPrivate } from "@/lib/axios/clients";
import { Subject } from "@/types/subject";

const USE_API_MOCKS =
    process.env.NEXT_PUBLIC_USE_API_MOCKS === "true" || !AppConfig.backend.base_url;

export interface CreateSubjectResponse {
    success: boolean;
    subject?: Subject;
    message?: string;
}

export interface BulkCreateSubjectsResponse {
    success: boolean;
    subjects?: Subject[];
    message?: string;
}

export async function createSubject(classId: string, payload: Subject): Promise<CreateSubjectResponse> {
    if (USE_API_MOCKS) {
        const mock = { ...payload, id: `mock-${Date.now()}` };
        return Promise.resolve({ success: true, subject: mock });
    }
    const { data } = await httpClientPrivate.post(`/classes/${classId}/subjects`, payload);
    return data;
}

export async function bulkCreateSubjects(classId: string, payloads: Subject[]): Promise<BulkCreateSubjectsResponse> {
    if (USE_API_MOCKS) {
        const mocks = payloads.map((s, i) => ({ ...s, id: `mock-${Date.now()}-${i}` }));
        return Promise.resolve({ success: true, subjects: mocks });
    }
    const { data } = await httpClientPrivate.post(`/classes/${classId}/subjects/bulk`, { subjects: payloads });
    return data;
}

export async function listSubjects(classId: string): Promise<Subject[]> {
    if (USE_API_MOCKS) {
        return Promise.resolve([
        {
            id: "mock-1",
            name: "Mathématiques",
            instructorName: "Dr Euler",
            instructorEmail: "euler@example.com",
            firstCourseDate: "2025-01-10",
            lastCourseDate: "2025-06-30",
        },
        ]);
    }
    const { data } = await httpClientPrivate.get(`/classes/${classId}/subjects`);
    return data;
}