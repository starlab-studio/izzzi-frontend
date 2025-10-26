export interface CreateClassRequest {
  className: string;
  studentCount: number;
  studentEmails: string;
  description?: string;
}

export interface CreateClassResponse {
  success: boolean;
  classId?: string;
  message?: string;
}

export interface Class {
  id: string;
  className: string;
  studentCount: number;
  studentEmails: string[];
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClassListResponse {
  classes: Class[];
  total: number;
}
