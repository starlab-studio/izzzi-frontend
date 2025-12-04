"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { subjectModalSchema, SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { ClassSubjectDetails } from "@/types/class";
import { cn } from "@/lib/utils";

const formatDateFromISO = (dateStr: string | null | undefined): string => {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
};

interface EditSubjectModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  subjectData?: ClassSubjectDetails | null;
  onSubmit?: (data: SubjectModalFormData) => void;
  onCancel?: () => void;
  className?: string;
}

export function EditSubjectModal({
  open,
  onOpenChange,
  subjectData,
  onSubmit,
  onCancel,
  className,
}: EditSubjectModalProps) {
  const form = useForm<SubjectModalFormData>({
    resolver: zodResolver(subjectModalSchema),
    defaultValues: {
      name: "",
      teacherFirstName: "",
      teacherLastName: "",
      teacherEmail: "",
      startDate: "",
      endDate: "",
    },
  });

  React.useEffect(() => {
    if (subjectData && open) {
      form.reset({
        name: subjectData.name || "",
        teacherFirstName: subjectData.teacher?.firstName || "",
        teacherLastName: subjectData.teacher?.lastName || "",
        teacherEmail: subjectData.teacher?.email || "",
        startDate: formatDateFromISO(subjectData.startDate),
        endDate: formatDateFromISO(subjectData.endDate),
      });
    }
  }, [subjectData, open, form]);

  React.useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const handleSubmit = (data: SubjectModalFormData) => {
    if (onSubmit) {
      onSubmit(data);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    form.reset();
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[540px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-6 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Modifier la matière
        </DialogTitle>

        <form
          id="edit-subject-form"
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
                <FieldLabel htmlFor="name" className="text-[14px] font-content text-content font-normal">
                  Nom de la matière
                </FieldLabel>
                <Input
                  {...field}
                  id="name"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nom de la matière"
                  className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <div className="flex gap-6 items-start">
            <Controller
              name="teacherFirstName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3 flex-1">
                  <FieldLabel
                    htmlFor="teacherFirstName"
                    className="text-[14px] font-content text-content font-normal"
                  >
                    Prénom de l'intervenant
                  </FieldLabel>
                  <Input
                    {...field}
                    id="teacherFirstName"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez le prénom de l'intervenant"
                    className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="teacherLastName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3 flex-1">
                  <FieldLabel
                    htmlFor="teacherLastName"
                    className="text-[14px] font-content text-content font-normal"
                  >
                    Nom de l'intervenant
                  </FieldLabel>
                  <Input
                    {...field}
                    id="teacherLastName"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez le nom de l'intervenant"
                    className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </div>

          <Controller
            name="teacherEmail"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
                <FieldLabel htmlFor="teacherEmail" className="text-[14px] font-content text-content font-normal">
                  Email de l'intervenant
                </FieldLabel>
                <Input
                  {...field}
                  id="teacherEmail"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez l'email de l'intervenant"
                  className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <div className="flex gap-6 items-start">
            <Controller
              name="startDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3 flex-1">
                  <FieldLabel htmlFor="startDate" className="text-[14px] font-content text-content font-normal">
                    Date du premier cours
                  </FieldLabel>
                  <Input
                    {...field}
                    id="startDate"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="JJ/MM/AAAA"
                    className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="endDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3 flex-1">
                  <FieldLabel htmlFor="endDate" className="text-[14px] font-content text-content font-normal">
                    Date du dernier cours
                  </FieldLabel>
                  <Input
                    {...field}
                    id="endDate"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="JJ/MM/AAAA"
                    className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </div>

          <div className="flex items-center gap-6 w-full justify-end mt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-[10px] font-content text-base text-content hover:opacity-80 transition-opacity"
            >
              Annuler
              <X className="h-4 w-4" />
            </button>

            <CustomButton
              type="submit"
              form="edit-subject-form"
              className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
            >
              Modifier la matière
              <MoveUpRight className="h-4 w-4" />
            </CustomButton>
          </div>
        </form>
      </div>
    </Modal>
  );
}

