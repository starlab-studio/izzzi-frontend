import { httpClientPrivate } from "@/lib/axios/clients";

export enum FileType {
  IMAGE = "image",
  DOCUMENT = "document",
  VIDEO = "video",
  AVATAR = "avatar",
}

export enum MimeType {
  JPEG = "image/jpeg",
  PNG = "image/png",
  GIF = "image/gif",
  WEBP = "image/webp",
}

export interface PresignedUploadRequest {
  fileName: string;
  mimeType: MimeType;
  fileType: FileType;
  fileSize: number;
  customFolder?: string;
}

export interface PresignedUploadResponse {
  uploadUrl: string;
  fileKey: string;
  fileUrl: string;
  expiresIn: number;
  requiredHeaders: Record<string, string>;
}

export interface UpdateAvatarRequest {
  avatarUrl: string;
}

export const StorageService = {

  async getPresignedUploadUrl(
    data: PresignedUploadRequest
  ): Promise<PresignedUploadResponse> {
    const response = await httpClientPrivate.post(
      "/storage/presigned-upload",
      data
    );
    return response.data;
  },


  async uploadToS3(
    uploadUrl: string,
    file: File,
    requiredHeaders: Record<string, string>,
    onProgress?: (progress: number) => void
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable && onProgress) {
          const progress = Math.round((event.loaded / event.total) * 100);
          onProgress(progress);
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve();
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      });

      xhr.addEventListener("error", () => {
        reject(new Error("Upload failed"));
      });

      xhr.open("PUT", uploadUrl);
      
      Object.entries(requiredHeaders).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });

      xhr.send(file);
    });
  },


  async updateAvatar(data: UpdateAvatarRequest): Promise<void> {
    const response = await httpClientPrivate.put("/profile/avatar", data);
    return response.data.data;
  },


  getMimeTypeFromFile(file: File): MimeType | null {
    const mimeTypeMap: Record<string, MimeType> = {
      "image/jpeg": MimeType.JPEG,
      "image/png": MimeType.PNG,
      "image/gif": MimeType.GIF,
      "image/webp": MimeType.WEBP,
    };
    return mimeTypeMap[file.type] || null;
  },


  validateAvatarFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 3 * 1024 * 1024; // 3MB
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: "Type de fichier non autorisé. Utilisez JPEG, PNG ou WEBP.",
      };
    }

    if (file.size > maxSize) {
      return {
        valid: false,
        error: "Le fichier est trop volumineux. Taille maximale : 3 Mo.",
      };
    }

    return { valid: true };
  },
};

