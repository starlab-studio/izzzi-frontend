"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X, Upload, Download, Info } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { subjectModalSchema, SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { cn } from "@/lib/utils";
import { downloadCsvTemplate, parseSubjectsCSV, validateSubjects } from "@/lib/csv/subjects";
import { Subject } from "@/types/subject";
import toast from "react-hot-toast";
import { HowItWorksModal } from "./HowItWorksModal";
import { useModal } from "@/hooks/useModal";

interface AddSubjectModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSubmit?: (data: SubjectModalFormData) => void;
  onCancel?: () => void;
  onImportCSV?: (subjects: Subject[]) => void;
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
  const howItWorksModal = useModal();

  const form = useForm<SubjectModalFormData>({
    resolver: zodResolver(subjectModalSchema),
    defaultValues: {
      name: "",
      instructorName: "",
      instructorEmail: "",
      firstCourseDate: "",
      lastCourseDate: "",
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

  const handleDownloadTemplate = () => {
    downloadCsvTemplate();
    if (onDownloadTemplate) {
      onDownloadTemplate();
    }
  };

  const handleImportCSV = () => {
    // Create a file input element
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv";
    input.onchange = async (e: Event) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) {
        return;
      }

      try {
        // Parse the CSV file
        const subjects = await parseSubjectsCSV(file);
        
        if (!subjects || subjects.length === 0) {
          toast.error("Aucune matière trouvée dans le fichier CSV. Vérifiez le format du fichier.");
          return;
        }

        // Validate the parsed subjects
        const validation = validateSubjects(subjects);
        
        if (!validation.valid) {
          // Show validation errors
          toast.error(`Erreurs de validation:\n${validation.errors.join('\n')}`, { duration: 5000 });
          return;
        }

        // Call the callback directly with the parsed subjects
        if (onImportCSV) {
          try {
            await Promise.resolve(onImportCSV(subjects));
          } catch (error) {
            console.error("Error calling onImportCSV callback:", error);
            toast.error("Erreur lors de l'import des matières");
          }
        } else {
          // Fallback to event dispatch if callback is not provided
          const event = new CustomEvent('csv-subjects-imported', { detail: subjects });
          window.dispatchEvent(event);
        }
      } catch (error) {
        console.error("Error parsing CSV:", error);
        toast.error(`Erreur lors de la lecture du fichier CSV: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      } finally {
        // Clean up the input element
        input.remove();
      }
    };
    input.click();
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
                howItWorksModal.onOpen();
              }}
            >
              Comment ça marche ? (1 minute)
            </a>
          </div>
          <div className="flex gap-4 sm:gap-[22px] items-center flex-wrap md:flex-nowrap">
            <CustomButton
              type="button"
              onClick={handleImportCSV}
              className="flex items-center justify-center gap-4 sm:gap-[29px] px-4 sm:px-[26px] py-3 sm:py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-sm sm:text-base text-content"
            >
              Importer un fichier CSV
              <Upload className="h-4 w-4" />
            </CustomButton>
            <CustomButton
              type="button"
              onClick={handleDownloadTemplate}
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
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex flex-col gap-2">
                  <FieldLabel htmlFor="name" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                    Nom de la matière
                  </FieldLabel>
                  <Input
                    {...field}
                    id="name"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez le nom de la matière"
                    autoComplete="off"
                    className={cn(
                      "h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base",
                      fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                    )}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                  )}
                </Field>
              )}
            />

            <Controller
              name="instructorName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="flex flex-col gap-2">
                  <FieldLabel htmlFor="instructorName" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                    Nom de l'intervenant <span className="font-normal">(facultatif)</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="instructorName"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez le nom de l'intervenant"
                    autoComplete="off"
                    className={cn(
                      "h-[45px] sm:h-[50px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base",
                      fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                    )}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                  )}
                </Field>
              )}
            />

            <Controller
              name="instructorEmail"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="flex flex-col gap-2">
                  <FieldLabel htmlFor="instructorEmail" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                    Email de l'intervenant <span className="font-normal">(facultatif)</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="instructorEmail"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Entrez l'email de l'intervenant"
                    autoComplete="off"
                    className={cn(
                      "h-[45px] px-4 sm:px-5 py-3 sm:py-[19px] border-input-normal text-sm sm:text-base",
                      fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                    )}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                  )}
                </Field>
              )}
            />

            <div className="flex gap-4 sm:gap-6 items-start flex-wrap">
              <Controller
                name="firstCourseDate"
                control={form.control}
                render={({ field, fieldState }) => {
                  // Convert string YYYY-MM-DD to Date object
                  const parseDate = (dateStr: string | undefined): Date | null => {
                    if (!dateStr || !dateStr.trim()) return null;
                    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                      const [year, month, day] = dateStr.split("-").map(Number);
                      return new Date(year, month - 1, day);
                    }
                    return null;
                  };

                  return (
                    <Field className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                      <FieldLabel htmlFor="firstCourseDate" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                        Date du premier cours <span className="font-normal">(facultatif)</span>
                      </FieldLabel>
                      <DatePicker
                        selectedDate={parseDate(field.value)}
                        onChange={(date) => {
                          field.onChange(date ? date.toISOString().split("T")[0] : "");
                        }}
                        placeholder="JJ/MM/AAAA"
                        error={fieldState.invalid}
                        onBlur={field.onBlur}
                        name={field.name}
                        className="w-full"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                      )}
                    </Field>
                  );
                }}
              />

              <Controller
                name="lastCourseDate"
                control={form.control}
                render={({ field, fieldState }) => {
                  // Convert string YYYY-MM-DD to Date object
                  const parseDate = (dateStr: string | undefined): Date | null => {
                    if (!dateStr || !dateStr.trim()) return null;
                    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                      const [year, month, day] = dateStr.split("-").map(Number);
                      return new Date(year, month - 1, day);
                    }
                    return null;
                  };

                  return (
                    <Field className="flex flex-col gap-2 flex-1 min-w-[100%] sm:min-w-0">
                      <FieldLabel htmlFor="lastCourseDate" className="text-[13px] sm:text-[14px] font-content text-content font-normal">
                        Date du dernier cours <span className="font-normal">(facultatif)</span>
                      </FieldLabel>
                      <DatePicker
                        selectedDate={parseDate(field.value)}
                        onChange={(date) => {
                          field.onChange(date ? date.toISOString().split("T")[0] : "");
                        }}
                        placeholder="JJ/MM/AAAA"
                        error={fieldState.invalid}
                        onBlur={field.onBlur}
                        name={field.name}
                        className="w-full"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                      )}
                    </Field>
                  );
                }}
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

      <HowItWorksModal
        open={howItWorksModal.open}
        onOpenChange={howItWorksModal.onOpenChange}
      />
    </Modal>
  );
}

