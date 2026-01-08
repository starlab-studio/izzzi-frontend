"use client";

import * as React from "react";
import { Copy, ArrowUpRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CustomButton from "@/components/CustomButton";
import { ConfirmRemoveMemberModal } from "./ConfirmRemoveMemberModal";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";
import { UserRole } from "@/types/user";
import { Membership } from "@/types/organization";

interface InviteCollaboratorsModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  members?: Membership[];
  invitationLink?: string;
  onInvite?: (email: string, role: UserRole) => void;
  onCopyLink?: () => void;
  onUpdateRole?: (memberId: string | number, role: UserRole) => void;
  onRemoveMember?: (memberId: string | number) => void;
}

export function InviteCollaboratorsModal({
  open,
  onOpenChange,
  className,
  members = [],
  invitationLink = "",
  onInvite,
  onCopyLink,
  onUpdateRole,
  onRemoveMember,
}: InviteCollaboratorsModalProps) {
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<UserRole>("learning_manager");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [memberToRemove, setMemberToRemove] = React.useState<Membership | null>(null);
  const confirmRemoveModal = useModal();

  React.useEffect(() => {
    if (!open) {
      setEmail("");
      setRole("learning_manager");
    }
  }, [open]);

  const handleInvite = async () => {
    if (!email || !onInvite) return;

    setIsSubmitting(true);
    try {
      await onInvite(email, role);
      setEmail("");
      setRole("learning_manager");
    } catch (error) {
      console.error("Error inviting collaborator:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyLink = async () => {
    if (invitationLink && onCopyLink) {
      try {
        await navigator.clipboard.writeText(invitationLink);
        onCopyLink();
      } catch (error) {
        console.error("Failed to copy link:", error);
      }
    }
  };

  const getAvatarColor = (index: number): string => {
    const colors = [
      "bg-[#f26103]", 
      "bg-[#f69d04]", 
      "bg-[#e0e0e0]",
    ];
    return colors[index % colors.length];
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[650px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-7">
        <div className="flex items-center justify-between w-full">
          <DialogTitle className="text-[18px] font-title text-content leading-normal">
            Inviter des collaborateurs
          </DialogTitle>
          <CustomButton
            onClick={handleCopyLink}
            variant="outline"
            className="bg-background border border-[#EAEAE9] hover:bg-background/80 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px]"
          >
            Copier le lien
            <Copy className="w-4 h-4" />
          </CustomButton>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Inviter par email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[45px] px-5 py-[19px] text-base font-content"
                disabled={isSubmitting}
              />
            </div>
            <Select
              value={role}
              onValueChange={(value) => setRole(value as UserRole)}
              disabled={isSubmitting}
            >
              <SelectTrigger className="w-[153px] h-[45px]">
                <SelectValue placeholder="Rôle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="learning_manager">Éditeur</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <CustomButton
            onClick={handleInvite}
            isLoading={isSubmitting}
            disabled={!email || isSubmitting}
            className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base px-[26px] py-4 h-auto flex items-center gap-[29px] w-fit"
          >
            Inviter
            <ArrowUpRight className="w-4 h-4" />
          </CustomButton>
        </div>

        <Separator className="my-0" />

        <div className="flex flex-col gap-4">
          <p className="text-base font-bold font-content text-content">
            Personnes disposant de l'accès
          </p>
          <div className="flex flex-col gap-4">
            {members.length === 0 ? (
              <p className="text-sm font-content text-content/60">
                Aucun membre pour le moment
              </p>
            ) : (
              members.map((member, index) => (
                <MemberRow
                  key={member.id}
                  member={member}
                  avatarColor={getAvatarColor(index)}
                  onUpdateRole={(newRole) => onUpdateRole?.(member.id, newRole)}
                  onRemove={() => {
                    setMemberToRemove(member);
                    confirmRemoveModal.onOpen();
                  }}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <ConfirmRemoveMemberModal
        open={confirmRemoveModal.open}
        onOpenChange={confirmRemoveModal.onOpenChange}
        memberName={memberToRemove ? (memberToRemove as any).firstName && (memberToRemove as any).lastName ? `${(memberToRemove as any).firstName} ${(memberToRemove as any).lastName}` : memberToRemove.userId : undefined}
        onConfirm={() => {
          if (memberToRemove) {
            onRemoveMember?.(memberToRemove.id);
            setMemberToRemove(null);
            confirmRemoveModal.onClose();
          }
        }}
        onCancel={() => {
          setMemberToRemove(null);
          confirmRemoveModal.onClose();
        }}
      />
    </Modal>
  );
}

interface MemberRowProps {
  member: Membership;
  avatarColor: string;
  onUpdateRole?: (role: UserRole) => void;
  onRemove?: () => void;
}

function MemberRow({
  member,
  avatarColor,
  onUpdateRole,
  onRemove,
}: MemberRowProps) {
  const getInitials = (member: Membership): string => {
    const firstName = (member as any).firstName || "";
    const lastName = (member as any).lastName || "";
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return `${first}${last}`.toUpperCase() || "U";
  };

  const getRoleLabel = (role: UserRole): string => {
    return role === "admin" ? "Admin" : "Éditeur";
  };

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex gap-4 items-center">
        {(member as any).avatarUrl ? (
          <img
            src={(member as any).avatarUrl}
            alt={(member as any).firstName && (member as any).lastName ? `${(member as any).firstName} ${(member as any).lastName}` : member.userId}
            className="w-[35px] h-[35px] rounded-full object-cover"
          />
        ) : (
          <div
            className={cn(
              "w-[35px] h-[35px] rounded-full flex items-center justify-center text-white text-base font-bold font-content",
              avatarColor
            )}
          >
            {getInitials(member)}
          </div>
        )}
        <p className="text-base font-content text-content">
          {(member as any).firstName && (member as any).lastName ? `${(member as any).firstName} ${(member as any).lastName}` : member.userId}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Select
          value={member.role}
          onValueChange={(value) => {
            onUpdateRole?.(value as UserRole);
          }}
        >
          <SelectTrigger className="w-[153px] h-[45px]">
            <SelectValue>{getRoleLabel(member.role)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="pedagogical_responsible">Éditeur</SelectItem>
          </SelectContent>
        </Select>
        <button
          type="button"
          onClick={() => onRemove?.()}
          className="text-sm font-content text-red-600 hover:text-red-700 underline px-2"
          title="Supprimer le membre"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

