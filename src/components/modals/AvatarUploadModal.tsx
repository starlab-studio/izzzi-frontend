"use client";

import * as React from "react";
import { X, ImageIcon, MoveUpRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogFooter, DialogTitle } from "@/components/ui/dialog";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";
import { StorageService } from "@/services/storage.service";

interface AvatarUploadModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  onUpload: (file: File) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  uploadProgress?: number;
  error?: Error | null;
}

export function AvatarUploadModal({
  open,
  onOpenChange,
  className,
  onUpload,
  onCancel,
  isLoading = false,
  uploadProgress = 0,
  error,
}: AvatarUploadModalProps) {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = StorageService.validateAvatarFile(file);
    if (!validation.valid) {
      setValidationError(validation.error || null);
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    setValidationError(null);
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (!file) return;

    const validation = StorageService.validateAvatarFile(file);
    if (!validation.valid) {
      setValidationError(validation.error || null);
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    setValidationError(null);
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleUpload = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreview(null);
    setValidationError(null);
    onCancel?.();
    onOpenChange?.(false);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setPreview(null);
    setValidationError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setSelectedFile(null);
      setPreview(null);
      setValidationError(null);
    }
    onOpenChange?.(newOpen);
  };

  const displayError = validationError || error?.message;

  return (
    <Modal
      open={open ?? false}
      onOpenChange={handleOpenChange}
      className={cn("sm:max-w-[438px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-6 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Modifier ma photo de profil
        </DialogTitle>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="w-full">
          {!preview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border border-dashed border-input-normal rounded-[8px] p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-content hover:bg-background transition-colors min-h-[200px]"
            >
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center">
                <ImageIcon className="w-8 h-8 text-input-normal" />
              </div>
              <div className="text-center">
                <p className="font-content text-sm text-content">
                  Glissez-déposez une image ou{" "}
                  <span className="text-content font-semibold underline">parcourez</span>
                </p>
                <p className="font-content text-xs text-input-normal mt-2">
                  JPEG, PNG ou WEBP • Max 3 Mo
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-background shadow-lg">
                  <img
                    src={preview}
                    alt="Prévisualisation"
                    className="w-full h-full object-cover"
                  />
                </div>
                {!isLoading && (
                  <button
                    onClick={handleClearFile}
                    className="absolute -top-2 -right-2 bg-content text-background rounded-full p-1.5 hover:bg-content/80 transition-colors"
                    title="Supprimer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {selectedFile && (
                <p className="text-center font-content text-sm text-input-normal">
                  {selectedFile.name}
                </p>
              )}
            </div>
          )}
        </div>

        {isLoading && uploadProgress > 0 && (
          <div className="w-full">
            <div className="flex justify-between text-sm font-content text-content mb-2">
              <span>Upload en cours...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-primary-dark h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {displayError && (
          <div className="w-full bg-primary-dark/10 border border-primary-dark rounded-[8px] p-4">
            <p className="text-sm text-primary-dark font-content">{displayError}</p>
          </div>
        )}

        <DialogFooter className="flex justify-between w-full mt-0 pt-0">
          <CustomButton
            onClick={handleUpload}
            isLoading={isLoading}
            disabled={isLoading || !selectedFile}
            className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Enregistrer
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>

          <CustomButton
            onClick={handleCancel}
            disabled={isLoading}
            variant="outline"
            className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-white border border-input-normal hover:bg-background h-auto font-content text-base text-content"
          >
            Annuler
            <X className="h-4 w-4" />
          </CustomButton>
        </DialogFooter>
      </div>
    </Modal>
  );
}
