"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import { DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { z } from "zod";
import { cn } from "@/lib/utils";

const replyContactSchema = z.object({
  subject: z
    .string()
    .min(1, "L'objet du message est requis")
    .max(200, "L'objet ne peut pas dépasser 200 caractères")
    .trim(),
  message: z
    .string()
    .min(1, "Le message est requis")
    .max(5000, "Le message ne peut pas dépasser 5000 caractères")
    .trim(),
});

type ReplyContactFormData = z.infer<typeof replyContactSchema>;

interface ReplyContactModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  contactName?: string;
  contactEmail?: string;
  defaultSubject?: string;
  defaultMessage?: string;
  onSend?: (subject: string, message: string) => void;
  onCancel?: () => void;
  className?: string;
}

export function ReplyContactModal({
  open,
  onOpenChange,
  contactName = "",
  contactEmail = "",
  defaultSubject = "",
  defaultMessage = "",
  onSend,
  onCancel,
  className,
}: ReplyContactModalProps) {
  const form = useForm<ReplyContactFormData>({
    resolver: zodResolver(replyContactSchema),
    defaultValues: {
      subject: defaultSubject || `Réponse à votre demande de contact`,
      message: defaultMessage,
    },
  });

  React.useEffect(() => {
    form.reset({
      subject: defaultSubject || `Réponse à votre demande de contact`,
      message: defaultMessage,
    });
  }, [defaultSubject, defaultMessage, form]);

  const handleSubmit = (data: ReplyContactFormData) => {
    if (onSend) {
      onSend(data.subject, data.message);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
    form.reset();
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
    form.reset();
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[683px] p-6 sm:p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-4">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Envoyer une réponse
        </DialogTitle>
        {contactName && contactEmail && (
          <p className="text-[12px] font-content text-muted-foreground leading-normal">
            Répondre à {contactName} ({contactEmail})
          </p>
        )}
      </div>

      <Separator className="bg-input-normal h-px my-4" />

      <form
        id="reply-contact-form"
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-4"
      >
        <Controller
          name="subject"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
              <FieldLabel htmlFor="subject" className="text-[14px] font-content text-content font-normal">
                Objet
              </FieldLabel>
              <Input
                {...field}
                id="subject"
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez l'objet du message"
                className="h-[50px] px-5 py-[19px] border-input-normal text-base"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
              <FieldLabel htmlFor="message" className="text-[14px] font-content text-content font-normal">
                Message
              </FieldLabel>
              <Textarea
                {...field}
                id="message"
                aria-invalid={fieldState.invalid}
                placeholder="Entrez votre message de réponse"
                className="min-h-[200px] sm:min-h-[250px] border-input-normal text-base px-5 py-[19px]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <DialogFooter className="flex-col sm:flex-row mt-4 gap-4">
          <CustomButton
            type="button"
            onClick={handleCancel}
            variant="outline"
            className="flex items-center justify-center gap-[29px] px-[26px] bg-white border-input-default h-auto py-3 font-content text-base"
          >
            Annuler
            <X className="h-4 w-4" />
          </CustomButton>

          <CustomButton
            type="submit"
            form="reply-contact-form"
            className="flex items-center justify-center gap-[29px] px-[26px] bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Envoyer la réponse
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>
        </DialogFooter>
      </form>
    </Modal>
  );
}

