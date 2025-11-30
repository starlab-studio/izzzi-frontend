export type UserPlan = "gratuit" | "super-izzzi" | "essai";

export interface UserData {
  name: string;
  plan: UserPlan;
  avatar?: string;
}

// TODO: Remplacer par des appels API pour récupérer les données utilisateur depuis le backend
export const mockUserData: UserData = {
  name: "Yoann Coualan",
  plan: "gratuit",
  // avatar: "/path/to/avatar.jpg", // Optionnel pour l'instant
};

// Fonction helper pour formater le nom du plan
export const formatPlanName = (plan: UserPlan): string => {
  switch (plan) {
    case "gratuit":
      return "Plan gratuit";
    case "super-izzzi":
      return "Super Izzzi";
    case "essai":
      return "Période d'essai";
    default:
      return "Plan gratuit";
  }
};

