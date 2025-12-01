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
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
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
