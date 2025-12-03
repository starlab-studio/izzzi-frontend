import axios from "axios";

import AppConfig from "@/constants/config";

const httpClientPublic = axios.create({
  baseURL: AppConfig.backend.api_base_url,
  timeout: Number.parseInt(AppConfig.backend.timeout),
  withCredentials: false,
});

const httpClientPrivate = axios.create({
  baseURL: AppConfig.backend.api_base_url,
  timeout: Number.parseInt(AppConfig.backend.timeout),
  withCredentials: true,
});

const aiHttpClientPublic = axios.create({
  baseURL: AppConfig.backend.ai_api_base_url,
  timeout: Number.parseInt(AppConfig.backend.timeout),
  withCredentials: false,
});

const aiHttpClientPrivate = axios.create({
  baseURL: AppConfig.backend.ai_api_base_url,
  timeout: Number.parseInt(AppConfig.backend.timeout),
  withCredentials: true,
});

httpClientPrivate.interceptors.request.use(
  (config) => {
    //   const authStore = useAuthStore();
    //   const token = authStore.token;
    //   if (token) {
    //     config.headers.Authorization = `Bearer ${token}`;
    //   }
    
    // Ajouter l'organizationId dans les headers si disponible
    // Note: On ne peut pas utiliser le hook useOrganizationStore ici car c'est en dehors d'un composant React
    // L'organizationId sera géré côté backend via les cookies/session ou via les paramètres de requête
    // Pour l'instant, on peut l'ajouter manuellement dans chaque service si nécessaire
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

aiHttpClientPrivate.interceptors.request.use(
  (config) => {
    //   const authStore = useAuthStore();
    //   const token = authStore.token;
    //   if (token) {
    //     config.headers.Authorization = `Bearer ${token}`;
    //   }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export {
  httpClientPublic,
  httpClientPrivate,
  aiHttpClientPublic,
  aiHttpClientPrivate,
};
