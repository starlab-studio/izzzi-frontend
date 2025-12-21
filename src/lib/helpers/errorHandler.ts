import { AxiosError } from "axios";

export interface BackendErrorResponse {
  success: boolean;
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  message: string;
  errors?: string[];
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const backendError = error.response?.data as
      | BackendErrorResponse
      | {
          message?: string | { message?: string; code?: string };
          errors?: any[];
        }
      | undefined;

    if (
      backendError?.errors &&
      Array.isArray(backendError.errors) &&
      backendError.errors.length > 0
    ) {
      const firstError = backendError.errors[0];
      if (
        typeof firstError === "object" &&
        firstError !== null &&
        "message" in firstError
      ) {
        return String(firstError.message);
      }
      if (typeof firstError === "string") {
        return firstError;
      }
      return String(firstError);
    }

    if (backendError?.message) {
      if (typeof backendError.message === "string") {
        return backendError.message;
      }
      if (
        typeof backendError.message === "object" &&
        backendError.message !== null &&
        "message" in backendError.message
      ) {
        return String(backendError.message.message);
      }
      return String(backendError.message);
    }

    switch (error.response?.status) {
      case 400:
        return "Données invalides. Veuillez vérifier les champs du formulaire.";
      case 401:
        return "Email ou mot de passe incorrect.";
      case 403:
        return "Accès refusé.";
      case 404:
        return "Ressource non trouvée.";
      case 409:
        return "Cette ressource existe déjà.";
      case 422:
        return "Les données fournies ne sont pas valides.";
      case 429:
        return "Trop de requêtes. Veuillez réessayer plus tard.";
      case 500:
        return "Erreur serveur. Veuillez réessayer plus tard.";
      case 503:
        return "Service temporairement indisponible.";
      default:
        return error.message || "Une erreur est survenue.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Une erreur inattendue est survenue.";
}

export function getDetailedErrors(error: unknown): string[] | null {
  if (error instanceof AxiosError) {
    const backendError = error.response?.data as
      | BackendErrorResponse
      | { errors?: any[] }
      | undefined;

    if (backendError?.errors && Array.isArray(backendError.errors)) {
      return backendError.errors.map((err) => {
        if (typeof err === "string") {
          return err;
        }
        if (typeof err === "object" && err !== null && "message" in err) {
          return String(err.message);
        }
        return String(err);
      });
    }

    return null;
  }
  return null;
}

export function isValidationError(error: unknown): boolean {
  if (error instanceof AxiosError) {
    return error.response?.status === 400 || error.response?.status === 422;
  }
  return false;
}

export function isAuthError(error: unknown): boolean {
  if (error instanceof AxiosError) {
    return error.response?.status === 401;
  }
  return false;
}

export function formatErrorForToast(error: unknown): {
  title: string;
  description: string;
} {
  const message = getErrorMessage(error);
  const detailedErrors = getDetailedErrors(error);

  if (isValidationError(error)) {
    return {
      title: "Erreur de validation",
      description: detailedErrors?.join("\n") || message,
    };
  }

  if (isAuthError(error)) {
    return {
      title: "Erreur d'authentification",
      description: message,
    };
  }

  return {
    title: "Erreur",
    description: message,
  };
}
