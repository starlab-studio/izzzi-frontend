import { ClassDetails, ClassSubjectDetails, Teacher, FormType } from "@/types/class";

// Mock teachers
const mockTeachers: Teacher[] = [
  {
    id: "teacher-1",
    firstName: "Kathleen",
    lastName: "Aichin",
    email: "kathleen.aichin@school.com",
  },
  {
    id: "teacher-2",
    firstName: "Marie",
    lastName: "Dupont",
    email: "marie.dupont@school.com",
  },
  {
    id: "teacher-3",
    firstName: "Jean",
    lastName: "Martin",
    email: "jean.martin@school.com",
  },
];

// Mock form types
export const mockFormTypes: FormType[] = [
  {
    id: "form-standard",
    name: "Formulaire standard",
    description: "Questions générales sur le cours",
  },
  {
    id: "form-detailed",
    name: "Formulaire détaillé",
    description: "Questions approfondies sur le contenu",
  },
  {
    id: "form-quick",
    name: "Formulaire rapide",
    description: "Feedback en 2 minutes",
  },
];

// Mock subjects
const mockSubjects: ClassSubjectDetails[] = [
  // Subject 1 - Pas encore de formulaire choisi (Figma variant 1 - ligne 1)
  {
    id: "subject-1",
    name: "UI design",
    teacher: mockTeachers[0],
    startDate: "2024-01-21",
    endDate: "2024-01-21",
    formType: null,
    feedbackMoments: [],
  },
  // Subject 2 - Formulaire configuré avec 2 moments (Figma variant 2)
  {
    id: "subject-2",
    name: "UI design",
    teacher: mockTeachers[0],
    startDate: "2024-01-21",
    endDate: "2024-01-21",
    formType: mockFormTypes[0],
    feedbackMoments: [
      {
        id: "moment-1",
        type: "during",
        label: "Pendant le cours",
        icon: "clock",
        formLink: "https://izzzi.app/feedback/subject-2/during",
        qrCodeUrl: "/api/qr-code/subject-2-during",
        feedbackStats: {
          received: 33,
          total: 24,
          visible: 33, // All visible in trial mode
          hidden: 0,
        },
        canEdit: true,
        lastReminderSent: null,
      },
      {
        id: "moment-2",
        type: "end",
        label: "Fin du cours (automatique)",
        icon: "check",
        formLink: "https://izzzi.app/feedback/subject-2/end",
        qrCodeUrl: "/api/qr-code/subject-2-end",
        feedbackStats: {
          received: 12,
          total: 24,
          visible: 12, // All visible in trial mode
          hidden: 0,
        },
        canEdit: false,
        lastReminderSent: null,
      },
    ],
  },
  // Subject 3 - Formulaire configuré (Figma variant 3 - période d'essai terminée)
  {
    id: "subject-3",
    name: "UI design",
    teacher: mockTeachers[0],
    startDate: "2024-01-21",
    endDate: "2024-01-21",
    formType: mockFormTypes[0],
    feedbackMoments: [
      {
        id: "moment-3",
        type: "during",
        label: "Pendant le cours",
        icon: "clock",
        formLink: "https://izzzi.app/feedback/subject-3/during",
        qrCodeUrl: "/api/qr-code/subject-3-during",
        feedbackStats: {
          received: 33,
          total: 24,
          visible: 5, // Limited visibility after trial
          hidden: 28,
        },
        canEdit: true,
        lastReminderSent: null,
      },
      {
        id: "moment-4",
        type: "end",
        label: "Fin du cours (automatique)",
        icon: "check",
        formLink: "https://izzzi.app/feedback/subject-3/end",
        qrCodeUrl: "/api/qr-code/subject-3-end",
        feedbackStats: {
          received: 12,
          total: 24,
          visible: 5, // Limited visibility after trial
          hidden: 7,
        },
        canEdit: false,
        lastReminderSent: new Date().toISOString(),
      },
    ],
  },
];

// Mock archived subjects
const mockArchivedSubjects: ClassSubjectDetails[] = [
  {
    id: "archived-subject-1",
    name: "UI design",
    teacher: mockTeachers[0],
    startDate: "2024-01-21",
    endDate: "2024-01-21",
    formType: mockFormTypes[0],
    feedbackMoments: [
      {
        id: "archived-moment-1",
        type: "during",
        label: "Pendant le cours",
        icon: "clock",
        formLink: "https://izzzi.app/feedback/archived-subject-1/during",
        qrCodeUrl: "/api/qr-code/archived-subject-1-during",
        feedbackStats: {
          received: 12,
          total: 24,
          visible: 12,
          hidden: 0,
        },
        canEdit: false,
        lastReminderSent: null,
      },
      {
        id: "archived-moment-2",
        type: "end",
        label: "Fin du cours (automatique)",
        icon: "check",
        formLink: "https://izzzi.app/feedback/archived-subject-1/end",
        qrCodeUrl: "/api/qr-code/archived-subject-1-end",
        feedbackStats: {
          received: 24,
          total: 24,
          visible: 24,
          hidden: 0,
        },
        canEdit: false,
        lastReminderSent: null,
      },
    ],
  },
  {
    id: "archived-subject-2",
    name: "Marketing Digital",
    teacher: mockTeachers[1],
    startDate: "2024-02-01",
    endDate: "2024-05-30",
    formType: mockFormTypes[1],
    feedbackMoments: [
      {
        id: "archived-moment-3",
        type: "during",
        label: "Pendant le cours",
        icon: "clock",
        formLink: "https://izzzi.app/feedback/archived-subject-2/during",
        qrCodeUrl: "/api/qr-code/archived-subject-2-during",
        feedbackStats: {
          received: 18,
          total: 24,
          visible: 18,
          hidden: 0,
        },
        canEdit: false,
        lastReminderSent: null,
      },
      {
        id: "archived-moment-4",
        type: "end",
        label: "Fin du cours (automatique)",
        icon: "check",
        formLink: "https://izzzi.app/feedback/archived-subject-2/end",
        qrCodeUrl: "/api/qr-code/archived-subject-2-end",
        feedbackStats: {
          received: 20,
          total: 24,
          visible: 20,
          hidden: 0,
        },
        canEdit: false,
        lastReminderSent: null,
      },
    ],
  },
];

// Mock désactivé pour tester la création de classe
export const mockClassDetails: Record<string, ClassDetails> = {};

// API-like functions

export const fetchClassDetails = async (classId: string): Promise<ClassDetails | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockClassDetails[classId] || null);
    }, 300);
  });
};

export const fetchSubjects = async (classId: string): Promise<ClassSubjectDetails[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const classDetails = mockClassDetails[classId];
      resolve(classDetails?.subjects || []);
    }, 200);
  });
};

export const chooseFormType = async (
  classId: string,
  subjectId: string,
  formTypeId: string
): Promise<ClassSubjectDetails> => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const classDetails = mockClassDetails[classId];
      const subject = classDetails?.subjects.find((s) => s.id === subjectId);
      if (subject) {
        const formType = mockFormTypes.find((f) => f.id === formTypeId);
        resolve({
          ...subject,
          formType: formType || null,
        });
      }
    }, 200);
  });
};

export const sendReminder = async (
  classId: string,
  subjectId: string,
  momentId: string
): Promise<void> => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Reminder sent for:", { classId, subjectId, momentId });
      resolve();
    }, 500);
  });
};

export const deleteSubject = async (
  classId: string,
  subjectId: string
): Promise<void> => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Subject deleted:", { classId, subjectId });
      resolve();
    }, 200);
  });
};

export const deleteFeedbackMoment = async (
  classId: string,
  subjectId: string,
  momentId: string
): Promise<void> => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Feedback moment deleted:", { classId, subjectId, momentId });
      resolve();
    }, 200);
  });
};

export const copyToClipboard = async (text: string): Promise<void> => {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    await navigator.clipboard.writeText(text);
  } else {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
  }
};





