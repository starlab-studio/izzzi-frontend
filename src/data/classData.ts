import { Class } from "@/types/class";

export const mockClasses: Class[] = [
  {
    id: 1,
    name: "M2DG",
    description: "Description de la classe",
    is_active: true,
    student_count: 24,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-20T10:00:00Z",
  },
  {
    id: 2,
    name: "3IWJ",
    description: "Devops",
    is_active: true,
    student_count: 18,
    created_at: "2024-01-10T10:00:00Z",
    updated_at: "2024-01-18T10:00:00Z",
  },
  {
    id: 3,
    name: "5IW",
    description: "Docker avancé",
    is_active: true,
    student_count: 28,
    created_at: "2024-01-05T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  },
];

export const getActiveClasses = (): Class[] => {
  return mockClasses.filter((cls) => cls.is_active);
};

export const getArchivedClasses = (): Class[] => {
  return mockClasses.filter((cls) => !cls.is_active);
};

