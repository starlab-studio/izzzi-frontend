import axios from "axios";

import AppConfig from "@/constants/config";
import { AuthService } from "@/services/auth.service";
import { useUserStore } from "@/store/user.store";
import { isPublicPage } from "@/utils/route.utils";

const httpClientPublic = axios.create({
  baseURL: AppConfig.backend.api_base_url,
  timeout: Number.parseInt(AppConfig.backend.timeout),
  withCredentials: false,
});

const httpClientPrivate = axios.create({
  baseURL: "/api",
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
    if (error.response) {
      console.log("[Axios Interceptor] Error intercepted", {
        status: error.response.status,
        url: error.config?.url,
        code: error.response.data?.code,
      });
    }

    if (!error.config) {
      return Promise.reject(error);
    }

    const originalRequest = error.config;

    const status = error.response?.status;
    const code = error.response?.data?.code;
    const url: string = originalRequest?.url || "";
    const isRefreshCall = url.includes("/refresh-token");
    const isSignInCall = url.includes("/signin");

    const redirectToLogin = () => {
      try {
        useUserStore.getState().clearUser();
      } catch (_) {}
      const currentPath = window.location.pathname;
      if (
        !currentPath.startsWith("/auth") &&
        !currentPath.startsWith("/unauthorized") &&
        currentPath !== "/"
      ) {
        window.location.href = "/auth/authenticate";
      }
    };

    if (status === 401 && !originalRequest._retry) {
      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "";
      const isOnPublicPage = isPublicPage(currentPath);

      console.log("[Axios Interceptor] 401 error detected", {
        url,
        code,
        isRefreshCall,
        isSignInCall,
        isOnPublicPage,
        responseData: error.response?.data,
      });

      if (isRefreshCall || isSignInCall) {
        console.log(
          "[Axios Interceptor] Refresh/signin call failed, redirecting to login"
        );
        redirectToLogin();
        return Promise.reject(error);
      }

      // Skip refresh token attempt if we're on a public page
      if (isOnPublicPage) {
        console.log(
          "[Axios Interceptor] On public page, skipping refresh token attempt"
        );
        redirectToLogin();
        return Promise.reject(error);
      }

      const nonRefreshableCodes = ["INVALID_TOKEN"];

      console.log("[Axios Interceptor] Checking error code:", {
        code,
        willRefresh: !code || !nonRefreshableCodes.includes(code),
        willRedirect: code && nonRefreshableCodes.includes(code),
      });

      if (code && nonRefreshableCodes.includes(code)) {
        console.log(
          "[Axios Interceptor] Non-refreshable token error, redirecting:",
          code
        );
        redirectToLogin();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        console.log("[Axios Interceptor] Already refreshing, queuing request");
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
        await AuthService.refreshToken();
        console.log(
          "[Axios Interceptor] Token refresh successful, retrying original request"
        );
        processQueue(null, null);
        isRefreshing = false;
        return httpClientPrivate(originalRequest);
      } catch (refreshError: any) {
        console.error("[Axios Interceptor] Token refresh failed:", {
          error: refreshError,
          status: refreshError?.response?.status,
          statusText: refreshError?.response?.statusText,
          data: refreshError?.response?.data,
          message: refreshError?.message,
        });
        processQueue(refreshError, null);
        isRefreshing = false;

        redirectToLogin();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export { httpClientPublic, httpClientPrivate };
