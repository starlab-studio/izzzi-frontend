import { Class } from "@/types/class";

export const mockClasses: Class[] = [
  {
    id: "1",
    className: "M2DG",
    description: "Description de la classe",
    studentCount: 24,
    studentEmails: [],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T10:00:00Z",
  },
  {
    id: "2",
    className: "3IWJ",
    description: "Devops",
    studentCount: 18,
    studentEmails: [],
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-18T10:00:00Z",
  },
  {
    id: "3",
    className: "5IW",
    description: "Docker avancé",
    studentCount: 28,
    studentEmails: [],
    createdAt: "2024-01-05T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
];

export const getActiveClasses = (): Class[] => {
  return mockClasses;
};

export const getArchivedClasses = (): Class[] => {
  return [];
};

