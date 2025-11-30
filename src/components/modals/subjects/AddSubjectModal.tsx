"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X, Upload, Download, Info } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { subjectModalSchema, SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { cn } from "@/lib/utils";

interface AddSubjectModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSubmit?: (data: SubjectModalFormData) => void;
  onCancel?: () => void;
  onImportCSV?: () => void;
  onDownloadTemplate?: () => void;
  classId?: string;
  className?: string;
}

export function AddSubjectModal({
  open,
  onOpenChange,
  onSubmit,
  onCancel,
  onImportCSV,
  onDownloadTemplate,
  classId,
  className,
}: AddSubjectModalProps) {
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
      className={cn("max-h-[90vh] bg-background overflow-hidden max-w-none w-auto", className)}
      contentProps={{
        className: "max-h-[90vh] flex flex-col overflow-x-hidden",
      }}
    >
      <div className="flex flex-col gap-4 items-start overflow-y-auto overflow-x-hidden flex-1 p-6 sm:p-8 scrollbar-hide md:scrollbar-hide min-w-0">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Ajouter une matière
        </DialogTitle>

        <div className="bg-white rounded-lg p-6 sm:p-8 w-full flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-[16px] sm:text-[18px] font-title text-content leading-normal">
              Télécharger le CSV pour ajouter plusieurs matières d'un coup.
            </p>
            <a
              href="#"
              className="text-[14px] sm:text-[16px] font-content text-content underline hover:no-underline"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Open help modal
              }}
            >
              Comment ça marche ? (1 minute)
            </a>
          </div>
          <div className="flex gap-4 sm:gap-[22px] items-center flex-wrap md:flex-nowrap">
            <CustomButton
              type="button"
              onClick={onImportCSV}
              className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-sm sm:text-base text-content"
            >
              Importer un fichier CSV
              <Upload className="h-4 w-4" />
            </CustomButton>
            <CustomButton
              type="button"
              onClick={onDownloadTemplate}
              className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-background border border-input-normal hover:bg-background/80 rounded-lg h-auto font-content text-sm sm:text-base text-content"
            >
              Télécharger notre modèle CSV
              <Download className="h-4 w-4" />
            </CustomButton>
          </div>
        </div>

        <p className="text-[16px] sm:text-[18px] font-title text-content leading-normal text-center w-full">
          ou
        </p>

        <div className="bg-white rounded-lg p-6 sm:p-8 w-full flex flex-col gap-4">
          <p className="text-[16px] sm:text-[18px] font-title text-content leading-normal">
            Ajouter les matières une par une.
          </p>

          <form
            id="add-subject-form"
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-4 sm:gap-5 w-full"
          >
            <div className="flex gap-4 sm:gap-6 items-start flex-wrap">
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                    <FieldLabel htmlFor="name" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                      Nom de la matière
                    </FieldLabel>
                    <Input
                      {...field}
                      id="name"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="Entrez le nom de la matière"
                      className="h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="teacherFirstName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                    <FieldLabel
                      htmlFor="teacherFirstName"
                      className="text-[13px] sm:text-[14px] font-content text-content font-normal"
                    >
                      Prénom de l'intervenant
                    </FieldLabel>
                    <Input
                      {...field}
                      id="teacherFirstName"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="Entrez le prénom de l'intervenant"
                      className="h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="teacherLastName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                    <FieldLabel
                      htmlFor="teacherLastName"
                      className="text-[13px] sm:text-[14px] font-content text-content font-normal"
                    >
                      Nom de l'intervenant
                    </FieldLabel>
                    <Input
                      {...field}
                      id="teacherLastName"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="Entrez le nom de l'intervenant"
                      className="h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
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
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2">
                  <FieldLabel htmlFor="teacherEmail" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                    Email de l'intervenant <span className="font-normal">(facultatif)</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="teacherEmail"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez l'email de l'intervenant"
                    className="h-[45px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <div className="flex gap-4 sm:gap-6 items-start flex-wrap">
              <Controller
                name="startDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                    <FieldLabel htmlFor="startDate" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                      Date du premier cours <span className="font-normal">(facultatif)</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="startDate"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="JJ/MM/AAAA"
                      className="h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="endDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                    <FieldLabel htmlFor="endDate" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                      Date du dernier cours <span className="font-normal">(facultatif)</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="endDate"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="JJ/MM/AAAA"
                      className="h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-2 items-center">
                <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-content shrink-0" />
                <p className="text-[11px] sm:text-[12px] font-content text-content">
                  Après création, vous serez redirigé vers la liste de vos matières.
                </p>
              </div>
              <CustomButton
                type="submit"
                form="add-subject-form"
                className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-sm sm:text-base text-content w-fit"
              >
                Ajouter la matière
                <MoveUpRight className="h-4 w-4" />
              </CustomButton>
            </div>
          </form>
        </div>
      </div>
    </Modal>
  );
}

