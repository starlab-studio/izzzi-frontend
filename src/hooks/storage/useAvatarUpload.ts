import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  StorageService,
  FileType,
  MimeType,
} from "@/services/storage.service";

interface UseAvatarUploadOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

interface UploadAvatarResult {
  fileUrl: string;
}

export function useAvatarUpload(options?: UseAvatarUploadOptions) {
  const queryClient = useQueryClient();
  const [uploadProgress, setUploadProgress] = useState(0);

  const mutation = useMutation({
    mutationFn: async (file: File): Promise<UploadAvatarResult> => {
      const validation = StorageService.validateAvatarFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      const mimeType = StorageService.getMimeTypeFromFile(file);
      if (!mimeType) {
        throw new Error("Type de fichier non supporté");
      }

      setUploadProgress(0);
      const presignedData = await StorageService.getPresignedUploadUrl({
        fileName: file.name,
        mimeType: mimeType,
        fileType: FileType.AVATAR,
        fileSize: file.size,
      });

      await StorageService.uploadToS3(
        presignedData.uploadUrl,
        file,
        presignedData.requiredHeaders,
        (progress) => setUploadProgress(progress)
      );

      await StorageService.updateAvatar({
        avatarUrl: presignedData.fileUrl,
      });

      return { fileUrl: presignedData.fileUrl };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setUploadProgress(0);
      options?.onSuccess?.();
    },
    onError: (error: Error) => {
      setUploadProgress(0);
      options?.onError?.(error);
    },
  });

  return {
    uploadAvatar: mutation.mutate,
    uploadAvatarAsync: mutation.mutateAsync,
    isUploading: mutation.isPending,
    uploadProgress,
    error: mutation.error,
    reset: mutation.reset,
  };
}

