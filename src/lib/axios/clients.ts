import axios from "axios";

import AppConfig from "@/constants/config";
import { AuthService } from "@/services/auth.service";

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

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

httpClientPrivate.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return httpClientPrivate(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // await AuthService.refreshToken(); TODO : après implémentation de refreshToken
        processQueue(null);
        return httpClientPrivate(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        window.location.href = "/signin";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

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
