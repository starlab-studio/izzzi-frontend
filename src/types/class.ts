export interface Class {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
  access_token?: string;
  student_count?: number;
  created_at: string;
  updated_at: string;
  user_subscriptions_id?: number;
}

export interface ClassSubject {
  id: number;
  name: string;
  is_active: boolean;
  user_classes_id: number;
  created_at: string;
  updated_at: string;
}

