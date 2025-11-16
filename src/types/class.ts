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
  userSubscriptionsId?: string;
}
export interface ClassListResponse {
  classes: Class[];
  total: number;
}
export interface ClassSubject {
  id: number;
  name: string;
  is_active: boolean;
  user_classes_id: number;
  created_at: string;
  updated_at: string;
}

