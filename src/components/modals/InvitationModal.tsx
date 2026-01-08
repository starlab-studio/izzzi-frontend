"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CustomButton from "@/components/CustomButton";
import {
  invitationModalSchema,
  InvitationModalFormData,
} from "@/components/forms/schemas/invitationModalSchema";
import { cn } from "@/lib/utils";
import { useSendInvitation } from "@/hooks/invitation/useSendInvitation";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";
import { Tooltip } from "@/components/ui/tooltip";
import toast from "react-hot-toast";
import ErrorAlert from "@/components/ErrorAlert";
import { getErrorMessage, getDetailedErrors } from "@/lib/helpers/errorHandler";

interface InvitationModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSuccess?: () => void;
  className?: string;
  hasActiveSubscription?: boolean;
}

const ROLES = [
  { value: "admin", label: "Admin" },
  { value: "learning_manager", label: "Editeur" },
] as const;

export function InvitationModal({
  open,
  onOpenChange,
  onSuccess,
  className,
  hasActiveSubscription: hasActiveSubscriptionProp,
}: InvitationModalProps) {
  const t = useTranslations();
  const { data: currentSubscription } = useCurrentSubscription();
  const hasActiveSubscription =
    hasActiveSubscriptionProp ?? !!(currentSubscription && currentSubscription.status !== "cancelled");

  const form = useForm<InvitationModalFormData>({
    resolver: zodResolver(invitationModalSchema),
    defaultValues: {
      email: "",
      role: "",
    },
  });

  const selectedRole = form.watch("role");
  const isLearningManagerSelected = selectedRole === "learning_manager";
  const isSubmitDisabled = !hasActiveSubscription && isLearningManagerSelected;

  const {
    mutate: sendInvitation,
    isPending,
    error,
  } = useSendInvitation({
    onSuccess: () => {
      toast.success("Invitation envoyée avec succès");
      form.reset();
      onSuccess?.();
      onOpenChange?.(false);
    },
  });

  const handleSubmit = (data: InvitationModalFormData) => {
    sendInvitation(data);
  };

  const handleCancel = () => {
    form.reset();
    onOpenChange?.(false);
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[550px] p-6 sm:p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-4">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Inviter des collaborateurs
        </DialogTitle>
        <p className="text-[12px] font-content text-content leading-normal">
          Envoyez une invitation par email pour ajouter un nouveau collaborateur
          à votre organisation.
        </p>
      </div>

      <Separator className="bg-input-normal h-px my-4" />

      {error && (
        <ErrorAlert
          title="Erreur lors de l'envoi de l'invitation"
          message={getErrorMessage(error, t)}
          errors={getDetailedErrors(error, t)}
          className="mb-4"
        />
      )}

      <form
        id="invitation-form"
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-4"
      >
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="flex flex-col gap-3"
            >
              <FieldLabel
                htmlFor="email"
                className="text-[14px] font-content text-content font-normal"
              >
                Inviter par email
              </FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez l'adresse email"
                className="h-[50px] px-5 py-[19px] border-input-normal text-base"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="flex flex-col gap-3"
            >
              <FieldLabel
                htmlFor="role"
                className="text-[14px] font-content text-content font-normal"
              >
                Rôle
              </FieldLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                defaultValue={field.value}
              >
                <SelectTrigger
                  id="role"
                  aria-invalid={fieldState.invalid}
                  className="h-[50px]"
                >
                  <SelectValue placeholder="Sélectionnez un rôle" />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <DialogFooter className="flex-col sm:flex-row mt-4 gap-4">
          <CustomButton
            type="button"
            onClick={handleCancel}
            variant="outline"
            disabled={isPending}
            className="flex items-center justify-center gap-[29px] px-[26px] bg-white border-input-default h-auto py-3 font-content text-base"
          >
            Annuler
            <X className="h-4 w-4" />
          </CustomButton>

          <Tooltip
            content="Vous devez souscrire à un abonnement avant de pouvoir inviter un responsable pédagogique."
            disabled={!isSubmitDisabled}
          >
            <CustomButton
              type="submit"
              form="invitation-form"
              disabled={isPending || isSubmitDisabled}
              className="flex items-center justify-center gap-[29px] px-[26px] bg-secondary-dark hover:bg-secondary-dark/90 disabled:opacity-50 disabled:cursor-not-allowed h-auto font-content text-base text-content"
            >
              {isPending ? "Envoi..." : "Inviter"}
              <MoveUpRight className="h-4 w-4" />
            </CustomButton>
          </Tooltip>
        </DialogFooter>
      </form>
    </Modal>
  );
}
