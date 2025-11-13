import { FeedbackSubject } from "@/types/feedback";

export const feedbackSubjects: FeedbackSubject[] = [
  {
    id: "1",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "end",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 3,
    alerts: [
      {
        id: "1",
        type: "negative",
        number: "1/3",
        content:
          "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
        timestamp: "Il y a 2 heures",
      },
    ],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
  {
    id: "2",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "during",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 3,
    alerts: [
      {
        id: "1",
        type: "positive",
        number: "1/2",
        content:
          "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
        timestamp: "Il y a 2 heures",
      },
    ],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
  {
    id: "3",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "end",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 3,
    alerts: [
      {
        id: "1",
        type: "negative",
        number: "1/3",
        content:
          "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
        timestamp: "Il y a 2 heures",
      },
    ],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
  {
    id: "4",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "during",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 0,
    alerts: [],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
  {
    id: "5",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "end",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 0,
    alerts: [],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
  {
    id: "6",
    name: "UI design",
    code: "A3UI",
    teacher: "Zoé Doe",
    formType: "during",
    feedbackCount: 17,
    score: 7.8,
    alertsCount: 0,
    alerts: [],
    summary:
      "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna.",
    trialInfo:
      "En essai jusqu'au 25 sept. 2025. Retours visibles (anonymes sur le plan gratuit)",
    hasVisibleRetours: true,
  },
];

export const feedbackTrial = {
  trialEndDate: "18 septembre 2025",
  isTrialActive: true,
};

