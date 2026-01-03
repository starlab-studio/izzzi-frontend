"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft, Pen, ArrowUpRight } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";

import { RoleGuard } from "@/components/auth/RoleGuard";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { useCurrentMembership } from "@/hooks/organization/useCurrentMembership";
import { useUpdateProfile, useUpdatePassword, useLogout } from "@/hooks/auth";
import CustomButton from "@/components/CustomButton";
import { AvatarUploadModal } from "@/components/modals";
import { ProfileForm } from "@/components/forms/profileForm";
import { useModal } from "@/hooks/useModal";
import { useAvatarUpload } from "@/hooks/storage";
import { PasswordForm } from "@/components/forms/passwordForm";
import { ProfileFormData } from "@/components/forms/schemas/profileSchema";
import { PasswordFormData } from "@/components/forms/schemas/passwordSchema";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";
import { Spinner } from "@/components/ui";

export default function ProfilePage() {
  const t = useTranslations();
  const router = useRouter();
  const { currentMembership } = useCurrentMembership();
  
  const isAdmin = currentMembership?.role === "admin";
  const { currentOrganization, isLoading: isLoadingOrganization } =
    useCurrentOrganization();
  const { data: currentUser, isLoading: isLoadingUser } = useCurrentUser();

  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [isEditingPassword, setIsEditingPassword] = React.useState(false);
  const avatarUploadModal = useModal();

  const {
    uploadAvatar,
    isUploading: isUploadingAvatar,
    uploadProgress,
    error: avatarUploadError,
    reset: resetAvatarUpload,
  } = useAvatarUpload({
    onSuccess: () => {
      avatarUploadModal.onClose();
      toast.success("Photo de profil mise à jour avec succès");
    },
    onError: (error) => {
      toast.error(error.message || "Erreur lors de l'upload de la photo");
    },
  });
  
  const updateProfileMutation = useUpdateProfile();
  const updatePasswordMutation = useUpdatePassword();
  const logoutMutation = useLogout();

  const profileInitialData = React.useMemo(() => ({
    firstName: currentUser?.firstName || "",
    lastName: currentUser?.lastName || "",
    email: currentUser?.email || "",
    organization: currentOrganization?.name || "",
  }), [currentUser, currentOrganization]);
  const isLoading = isLoadingUser || isLoadingOrganization;

  const handleBack = () => {
    router.push("/dashboard");
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
  };

  const handleEditProfilePhoto = () => {
    resetAvatarUpload();
    avatarUploadModal.onOpen();
  };

  const handleSaveProfile = (data: ProfileFormData) => {
    updateProfileMutation.mutate(
      {
        firstname: data.firstName,
        lastname: data.lastName,
        email: data.email,
        organizationId: currentOrganization?.id,
        organizationName: isAdmin ? data.organization : undefined,
      },
      {
        onSuccess: () => {
      setIsEditingProfile(false);
      toast.success("Profil mis à jour avec succès");
        },
    }
    );
  };

  const handleSavePassword = (data: PasswordFormData) => {
    updatePasswordMutation.mutate(
      {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      },
      {
        onSuccess: () => {
          setIsEditingPassword(false);
          toast.success("Mot de passe modifié avec succès");
        },
      }
    );
  };

  const getInitials = () => {
    const first = profileInitialData.firstName?.charAt(0) || "";
    const last = profileInitialData.lastName?.charAt(0) || "";
    return `${first}${last}`.toUpperCase() || "U";
  };

  if (isLoading) {
    return (
      <RoleGuard allowedRoles={["learning_manager"]}>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Spinner message="Chargement du profil..." />
        </div>
      </RoleGuard>
    );
  }

  return (
    <RoleGuard allowedRoles={['learning_manager']}>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-center">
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
                  onClick={handleEditProfilePhoto}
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
              isLoading={logoutMutation.isPending}
              disabled={logoutMutation.isPending}
              className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px] w-full justify-center"
            >
              Déconnexion
              <ArrowUpRight className="w-4 h-4" />
            </CustomButton>
          </div>

          <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-center">
            <p className="font-title text-[18px] text-content">
              Modifier mes informations personnelles
            </p>
            <ErrorAlert
              title="Erreur lors de la mise à jour du profil"
              message={
                updateProfileMutation.error
                  ? getErrorMessage(updateProfileMutation.error, t)
                  : null
              }
              errors={
                updateProfileMutation.error
                  ? getDetailedErrors(updateProfileMutation.error, t)
                  : null
              }
            />
            <ProfileForm
              initialData={profileInitialData}
              onSubmit={handleSaveProfile}
              onCancel={() => setIsEditingProfile(false)}
              isLoading={updateProfileMutation.isPending}
              isEditing={isEditingProfile}
              onEdit={handleEditProfile}
              showOrganization={false}
            />
          </div>

          <div className="bg-white border border-input-normal rounded-[8px] p-12 flex flex-col gap-[38px] items-center">
            <p className="font-title text-[18px] text-content">
              Modifier mon mot de passe
            </p>
            <ErrorAlert
              title="Erreur lors de la modification du mot de passe"
              message={
                updatePasswordMutation.error
                  ? getErrorMessage(updatePasswordMutation.error, t)
                  : null
              }
              errors={
                updatePasswordMutation.error
                  ? getDetailedErrors(updatePasswordMutation.error, t)
                  : null
              }
            />
            <PasswordForm
              onSubmit={handleSavePassword}
              onCancel={() => setIsEditingPassword(false)}
              isLoading={updatePasswordMutation.isPending}
              isEditing={isEditingPassword}
              onEdit={() => setIsEditingPassword(true)}
            />
          </div>
        </div>
      </div>

      <AvatarUploadModal
        open={avatarUploadModal.open}
        onOpenChange={avatarUploadModal.onOpenChange}
        onUpload={uploadAvatar}
        onCancel={() => {
          resetAvatarUpload();
          avatarUploadModal.onClose();
        }}
        isLoading={isUploadingAvatar}
        uploadProgress={uploadProgress}
        error={avatarUploadError}
      />
    </RoleGuard>
  );
}