export type UserStatus = "pending" | "active" | "suspended";

export const userStatusConfig: Record<
  UserStatus,
  { label: string; color: string; bgColor: string }
> = {
  active: {
    label: "Actif",
    color: "text-tertiary",
    bgColor: "bg-green-100",
  },
  pending: {
    label: "En attente",
    color: "text-content",
    bgColor: "bg-secondary-light",
  },
  suspended: {
    label: "Suspendu",
    color: "text-content",
    bgColor: "bg-red-100",
  },
};

export function getUserStatusConfig(status: UserStatus) {
  return userStatusConfig[status] || userStatusConfig.pending;
}
