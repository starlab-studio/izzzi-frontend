"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft, Pen, ArrowUpRight, Check } from "lucide-react";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { useUpdateProfile, useUpdatePassword, useDeleteAccount } from "@/hooks/auth";
import CustomButton from "@/components/CustomButton";
import { DeleteAccountModal } from "@/components/modals";
import { ProfileForm } from "@/components/forms/profileForm";
import { PasswordForm } from "@/components/forms/passwordForm";
import { ProfileFormData } from "@/components/forms/schemas/profileSchema";
import { PasswordFormData } from "@/components/forms/schemas/passwordSchema";
import { useModal } from "@/hooks/useModal";

export default function AdminProfilePage() {
  const router = useRouter();
  const { currentOrganization } = useCurrentOrganization();
  const { data: currentUser } = useCurrentUser();
  const deleteAccountModal = useModal();

  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [isEditingPassword, setIsEditingPassword] = React.useState(false);
  
  const updateProfileMutation = useUpdateProfile();
  const updatePasswordMutation = useUpdatePassword();
  const deleteAccountMutation = useDeleteAccount();

  const profileInitialData = React.useMemo(() => ({
    firstName: currentUser?.firstName || "",
    lastName: currentUser?.lastName || "",
    email: currentUser?.email || "",
    organization: currentOrganization?.name || "",
  }), [currentUser, currentOrganization]);

  const handleBack = () => {
    router.push("/dashboard");
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      document.cookie = "access_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT;";
      document.cookie = "refresh_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT;";
      localStorage.clear();
      sessionStorage.clear();
    }
    router.push("/signin");
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
  };

  const handleSaveProfile = async (data: ProfileFormData) => {
    try {
      await updateProfileMutation.mutateAsync({
        firstname: data.firstName,
        lastname: data.lastName,
        email: data.email,
        organizationId: currentOrganization?.id,
        organizationName: data.organization,
      });
      setIsEditingProfile(false);
      toast.success("Profil mis à jour avec succès");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde du profil:", error);
      toast.error("Erreur lors de la mise à jour du profil");
    }
  };

  const handleCancelProfile = () => {
    setIsEditingProfile(false);
  };

  const handleEditPassword = () => {
    setIsEditingPassword(true);
  };

  const handleSavePassword = async (data: PasswordFormData) => {
    try {
      await updatePasswordMutation.mutateAsync({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      });
      setIsEditingPassword(false);
      toast.success("Mot de passe modifié avec succès");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde du mot de passe:", error);
      toast.error("Erreur lors de la modification du mot de passe");
    }
  };

  const handleCancelPassword = () => {
    setIsEditingPassword(false);
  };

  const handleDeleteAccount = () => {
    deleteAccountModal.onOpen();
  };

  const handleBillingDashboard = () => {
    // TODO: Rediriger vers le tableau de bord de facturation
    console.log("Accéder au tableau de bord de facturation");
  };

  const getInitials = () => {
    const first = profileInitialData.firstName?.charAt(0) || "";
    const last = profileInitialData.lastName?.charAt(0) || "";
    return `${first}${last}`.toUpperCase() || "U";
  };

  return (
    <>
      <RoleGuard allowedRoles={['admin']}>
        <div className="min-h-screen bg-background">
          <div className="flex items-center gap-[13px] mb-[24px]">
            <button
              onClick={handleBack}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                <MoveUpLeft className="w-4 h-4 text-content" />
              </div>
              <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
                Retour
              </span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex flex-col gap-6 w-full lg:w-auto">
              <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-center w-full lg:w-[419px]">
                <div className="flex flex-col gap-5 items-center w-[164px]">
                  <div className="relative">
                    <div className="w-[164px] h-[164px] rounded-full bg-background flex items-center justify-center">
                      {currentUser?.avatarUrl ? (
                        <img
                          src={currentUser.avatarUrl}
                          alt={`${profileInitialData.firstName} ${profileInitialData.lastName}`}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="font-title text-[32px] text-input-normal">
                          {getInitials()}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={handleEditProfile}
                      className="absolute bottom-0 right-0 bg-secondary-dark rounded-full p-[10px] flex items-center justify-center hover:bg-secondary-dark/90 transition-colors"
                      title="Modifier la photo"
                    >
                      <Pen className="w-4 h-4 text-content" />
                    </button>
                  </div>

                  <p className="font-title text-base font-bold text-content text-center">
                    {profileInitialData.firstName} {profileInitialData.lastName}
                  </p>
                  <p className="font-content text-sm text-content">
                    {profileInitialData.email}
                  </p>
                  <p className="font-content text-[10px] font-semibold text-content text-center">
                    {profileInitialData.organization}
                  </p>
                </div>

                <CustomButton
                  onClick={handleLogout}
                  className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px] w-full justify-center"
                >
                  Déconnexion
                  <ArrowUpRight className="w-4 h-4" />
                </CustomButton>
              </div>

              <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-start w-full lg:w-[419px]">
                <p className="font-title text-[18px] text-content">
                  Gérer la facturation
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex gap-5 items-center">
                    <Check className="w-4 h-4 text-content flex-shrink-0" />
                    <p className="font-content text-base text-content">
                      Gère tes informations de paiement
                    </p>
                  </div>
                  <div className="flex gap-5 items-center">
                    <Check className="w-4 h-4 text-content flex-shrink-0" />
                    <p className="font-content text-base text-content">
                      Télécharge tes factures
                    </p>
                  </div>
                  <div className="flex gap-5 items-center">
                    <Check className="w-4 h-4 text-content flex-shrink-0" />
                    <p className="font-content text-base text-content">
                      Arrête ton abonnement
                    </p>
                  </div>
                  <div className="flex gap-5 items-center">
                    <Check className="w-4 h-4 text-content flex-shrink-0" />
                    <p className="font-content text-base text-content">
                      Gère tes utilisateurs
                    </p>
                  </div>
                </div>
                <CustomButton
                  onClick={handleBillingDashboard}
                  variant="outline"
                  className="bg-white border border-input-normal hover:bg-background text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px] w-full justify-center"
                >
                  Accéder au tableau de bord
                  <ArrowUpRight className="w-4 h-4" />
                </CustomButton>
              </div>
            </div>

            <div className="flex-1 w-full">
              <ProfileForm
                initialData={profileInitialData}
                onSubmit={handleSaveProfile}
                onCancel={handleCancelProfile}
                isLoading={updateProfileMutation.isPending}
                isEditing={isEditingProfile}
                onEdit={handleEditProfile}
              />
            </div>

            <div className="flex flex-col gap-6 w-full lg:w-auto">
              <PasswordForm
                onSubmit={handleSavePassword}
                onCancel={handleCancelPassword}
                isLoading={updatePasswordMutation.isPending}
                isEditing={isEditingPassword}
                onEdit={handleEditPassword}
              />

              <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-start w-full lg:w-[454px]">
                <p className="font-title text-[18px] text-content">
                  Supprimer mon compte et toutes mes données
                </p>
                <CustomButton
                  type="button"
                  onClick={handleDeleteAccount}
                  variant="outline"
                  className="bg-white border border-input-normal hover:bg-background text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
                >
                  Je supprime mon compte
                  <ArrowUpRight className="w-4 h-4" />
                </CustomButton>
              </div>
            </div>
          </div>
    </div>
      </RoleGuard>

      {/* Modal rendue en dehors du RoleGuard pour éviter les problèmes de rendu */}
      <DeleteAccountModal
        open={deleteAccountModal.open}
        onOpenChange={deleteAccountModal.onOpenChange}
        onConfirm={async () => {
          try {
            await deleteAccountMutation.mutateAsync();
            deleteAccountModal.onClose();
            toast.success("Compte supprimé avec succès");
          } catch (error) {
            console.error("Erreur lors de la suppression du compte:", error);
            toast.error("Erreur lors de la suppression du compte");
          }
        }}
        onCancel={deleteAccountModal.onClose}
      />
    </>
  );
}

