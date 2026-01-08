"use client";

import { useState } from "react";
import {
  Users,
  GraduationCap,
  FileQuestion,
  MessageSquare,
  Plus,
  Trash2,
  MoveUpLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CustomButton from "@/components/CustomButton";
import { InvitationModal } from "@/components/modals/InvitationModal";
import { ConfirmRemoveMemberModal } from "@/components/modals/ConfirmRemoveMemberModal";
import { useModal } from "@/hooks/useModal";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import {
  useOrganizationMembers,
  useOrganizationStats,
  useUpdateMemberRole,
  useRemoveMember,
} from "@/hooks/organization";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { OrganizationMember } from "@/services/organization.service";
import { UserRole } from "@/types/user";
import { cn } from "@/lib/utils";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";

const ROLES = [
  { value: "admin", label: "Admin" },
  { value: "learning_manager", label: "Editeur" },
] as const;

export default function AdminDashboardPage() {
  const router = useRouter();
  const { currentOrganization } = useCurrentOrganization();
  const organizationId = currentOrganization?.id || null;

  const { data: members, isLoading: membersLoading } =
    useOrganizationMembers(organizationId);
  const { data: stats, isLoading: statsLoading } =
    useOrganizationStats(organizationId);
  const { data: currentUser } = useCurrentUser();
  const { data: currentSubscription } = useCurrentSubscription();

  const invitationModal = useModal();
  const removeMemberModal = useModal();
  const updateRoleMutation = useUpdateMemberRole();
  const removeMemberMutation = useRemoveMember();

  const [memberToDelete, setMemberToDelete] =
    useState<OrganizationMember | null>(null);

  const hasActiveSubscription = !!(
    currentSubscription && currentSubscription.status !== "cancelled"
  );

  const isCurrentUser = (member: OrganizationMember): boolean => {
    return currentUser?.id === member.user.id;
  };

  const handleBack = () => {
    router.push("/profile/admin");
  };

  const handleRoleChange = async (
    member: OrganizationMember,
    newRole: UserRole
  ) => {
    if (!organizationId) return;

    try {
      await updateRoleMutation.mutateAsync({
        organizationId,
        membershipId: member.id,
        role: newRole,
      });
      toast.success("Rôle mis à jour avec succès");
    } catch (error) {
      console.error("Error updating role:", error);
      toast.error("Erreur lors de la mise à jour du rôle");
    }
  };

  const handleRemoveMemberClick = (member: OrganizationMember) => {
    setMemberToDelete(member);
    removeMemberModal.onOpen();
  };

  const handleConfirmRemoveMember = async () => {
    if (!organizationId || !memberToDelete) return;

    try {
      await removeMemberMutation.mutateAsync({
        organizationId,
        membershipId: memberToDelete.id,
      });
      toast.success("Membre supprimé avec succès");
      removeMemberModal.onClose();
      setMemberToDelete(null);
    } catch (error) {
      console.error("Error removing member:", error);
      toast.error("Erreur lors de la suppression du membre");
    }
  };

  const getAvatarColor = (index: number): string => {
    const colors = [
      "bg-[#f26103]",
      "bg-[#f69d04]",
      "bg-[#e0e0e0]",
      "bg-primary-dark",
      "bg-secondary-dark",
    ];
    return colors[index % colors.length];
  };

  const getInitials = (firstName: string, lastName: string): string => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return `${first}${last}`.toUpperCase() || "U";
  };

  const getRoleLabel = (role: UserRole): string => {
    const roleMap: Record<string, string> = {
      admin: "Admin",
      learning_manager: "Editeur",
    };
    return roleMap[role] || role;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <button
          onClick={handleBack}
          className="flex items-center gap-3 group w-fit"
        >
          <div className="w-[43px] h-[43px] bg-background rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
            <MoveUpLeft className="w-4 h-4 text-content" />
          </div>
          <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
            Retour
          </span>
        </button>
        <div className="flex-1 lg:max-w-md">
          <SubscriptionAlertBanner context="members" className="mb-0" />
        </div>
      </div>

      <div>
        <h1 className="font-title text-2xl text-content mb-2">
          Tableau de bord Admin
        </h1>
        <p className="font-content text-sm text-muted-foreground">
          Vue d&apos;ensemble de votre organisation
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="bg-secondary-dark text-content border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-content">
                {statsLoading ? "..." : stats?.totalUsers || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-muted-foreground">
                Utilisateurs
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-dark text-white border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-white">
                {statsLoading ? "..." : stats?.totalClasses || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-white/80">
                Classes
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background-muted border border-input-normal text-content">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <FileQuestion className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <p className="font-title text-xl md:text-2xl text-content">
                  {statsLoading ? "..." : stats?.totalQuizzes || 0}
                </p>
                <p className="font-content text-xs text-muted-foreground">
                  ({statsLoading ? "..." : stats?.avgQuizzesPerClass || 0}{" "}
                  moy/classe)
                </p>
              </div>
              <p className="font-content text-xs md:text-sm text-muted-foreground">
                Formulaires
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-light text-content border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <MessageSquare className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <p className="font-title text-xl md:text-2xl text-content">
                  {statsLoading ? "..." : stats?.totalFeedbacks || 0}
                </p>
                <p className="font-content text-xs text-muted-foreground">
                  ({statsLoading ? "..." : stats?.avgFeedbacksPerClass || 0}{" "}
                  moy/classe)
                </p>
              </div>
              <p className="font-content text-xs md:text-sm text-muted-foreground">
                Retours
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg border border-input-normal p-4 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="font-title text-lg text-content">Utilisateurs</h2>
            <p className="font-content text-sm text-muted-foreground mt-1">
              Liste des membres de votre organisation
            </p>
          </div>
          <CustomButton
            onClick={invitationModal.onOpen}
            disabled={!hasActiveSubscription}
            className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm px-4 py-2 h-auto flex items-center gap-2 w-fit disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Inviter un membre
          </CustomButton>
        </div>

        {membersLoading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        ) : !members || members.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Aucun membre pour le moment</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-input-normal">
                    <th className="text-left py-3 px-4 font-content font-semibold text-sm text-content">
                      Utilisateur
                    </th>
                    <th className="text-left py-3 px-4 font-content font-semibold text-sm text-content">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 font-content font-semibold text-sm text-content">
                      Rôle
                    </th>
                    <th className="text-right py-3 px-4 font-content font-semibold text-sm text-content">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => {
                    const isCurrent = isCurrentUser(member);
                    return (
                      <tr
                        key={member.id}
                        className={cn(
                          "border-b border-input-normal last:border-0",
                          isCurrent && "bg-secondary-light/30"
                        )}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            {member.user.avatarUrl ? (
                              <Image
                                src={member.user.avatarUrl}
                                alt={`${member.user.firstName} ${member.user.lastName}`}
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div
                                className={cn(
                                  "w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold font-content",
                                  getAvatarColor(index)
                                )}
                              >
                                {getInitials(
                                  member.user.firstName,
                                  member.user.lastName
                                )}
                              </div>
                            )}
                            <div>
                              <p className="font-content text-sm font-medium text-content">
                                {member.user.firstName} {member.user.lastName}
                                {isCurrent && (
                                  <span className="ml-2 text-xs text-muted-foreground font-normal">
                                    (Vous)
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-content text-sm text-content">
                            {member.user.email}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <Select
                            value={member.role}
                            onValueChange={(value) =>
                              handleRoleChange(member, value as UserRole)
                            }
                            disabled={updateRoleMutation.isPending || isCurrent}
                          >
                            <SelectTrigger className="w-[200px]">
                              <SelectValue>
                                {getRoleLabel(member.role)}
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {ROLES.map((role) => (
                                <SelectItem key={role.value} value={role.value}>
                                  {role.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveMemberClick(member)}
                            disabled={
                              removeMemberMutation.isPending ||
                              member.role === "admin" ||
                              isCurrent
                            }
                            className={cn(
                              "p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors",
                              (member.role === "admin" || isCurrent) &&
                                "opacity-50 cursor-not-allowed",
                              removeMemberMutation.isPending && "opacity-50"
                            )}
                            title={
                              isCurrent
                                ? "Impossible de supprimer votre propre compte"
                                : member.role === "admin"
                                ? "Impossible de supprimer un administrateur"
                                : "Supprimer le membre"
                            }
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden flex flex-col gap-4">
              {members.map((member, index) => {
                const isCurrent = isCurrentUser(member);
                return (
                  <div
                    key={member.id}
                    className={cn(
                      "border border-input-normal rounded-lg p-4",
                      isCurrent && "bg-secondary-light/30"
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {member.user.avatarUrl ? (
                          <Image
                            src={member.user.avatarUrl}
                            alt={`${member.user.firstName} ${member.user.lastName}`}
                            width={40}
                            height={40}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div
                            className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold font-content",
                              getAvatarColor(index)
                            )}
                          >
                            {getInitials(
                              member.user.firstName,
                              member.user.lastName
                            )}
                          </div>
                        )}
                        <div>
                          <p className="font-content text-sm font-medium text-content">
                            {member.user.firstName} {member.user.lastName}
                            {isCurrent && (
                              <span className="ml-2 text-xs text-muted-foreground font-normal">
                                (Vous)
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveMemberClick(member)}
                        disabled={
                          removeMemberMutation.isPending ||
                          member.role === "admin" ||
                          isCurrent
                        }
                        className={cn(
                          "p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors",
                          (member.role === "admin" || isCurrent) &&
                            "opacity-50 cursor-not-allowed",
                          removeMemberMutation.isPending && "opacity-50"
                        )}
                        title={
                          isCurrent
                            ? "Impossible de supprimer votre propre compte"
                            : member.role === "admin"
                            ? "Impossible de supprimer un administrateur"
                            : "Supprimer le membre"
                        }
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="font-content text-xs text-muted-foreground mb-1">
                          Email
                        </p>
                        <p className="font-content text-sm text-content">
                          {member.user.email}
                        </p>
                      </div>
                      <div>
                        <p className="font-content text-xs text-muted-foreground mb-1">
                          Rôle
                        </p>
                        <Select
                          value={member.role}
                          onValueChange={(value) =>
                            handleRoleChange(member, value as UserRole)
                          }
                          disabled={updateRoleMutation.isPending || isCurrent}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue>
                              {getRoleLabel(member.role)}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {ROLES.map((role) => (
                              <SelectItem key={role.value} value={role.value}>
                                {role.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      <InvitationModal
        open={invitationModal.open}
        onOpenChange={invitationModal.onOpenChange}
        onSuccess={() => {
          // Refresh members list after successful invitation
        }}
        hasActiveSubscription={hasActiveSubscription}
      />

      <ConfirmRemoveMemberModal
        open={removeMemberModal.open}
        onOpenChange={removeMemberModal.onOpenChange}
        memberName={
          memberToDelete
            ? `${memberToDelete.user.firstName} ${memberToDelete.user.lastName}`
            : undefined
        }
        onConfirm={handleConfirmRemoveMember}
        onCancel={() => {
          setMemberToDelete(null);
        }}
      />
    </div>
  );
}
