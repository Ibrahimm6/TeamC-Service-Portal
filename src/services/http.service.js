import axios from "axios";
import environment from "../environment";
import {
  clearAuthSession,
  getAuthToken,
  getRefreshToken,
  updateAuthTokens,
} from "../helpers/authStorage";
import { getLocalStorage } from "../helpers/local-storage";
import PathConstants from "../routes/pathConstants";
import { handleError } from "./error.service";

const REQUEST_TIMEOUT_MS = 30000;
const UPLOAD_TIMEOUT_MS = 60000;

const apiClient = axios.create({
  baseURL: environment.API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Separate bare client for refresh to avoid interceptor loops
const refreshClient = axios.create({
  baseURL: environment.API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, newToken = null) => {
  failedQueue.forEach((promise) => {
    if (error) promise.reject(error);
    else promise.resolve(newToken);
  });
  failedQueue = [];
};

export const getLang = () => {
  const saved = getLocalStorage(environment.lang);
  return saved?.startsWith("en") ? "en" : "ar";
};

const redirectToLogin = () => {
  clearAuthSession();
  if (window.location.pathname !== PathConstants.LOGIN) {
    window.location.assign(PathConstants.LOGIN);
  }
};

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers["Accept-Language"] = getLang();

  // Let the browser set multipart/form-data boundary automatically on file uploads
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
    if (config.timeout === undefined || config.timeout === REQUEST_TIMEOUT_MS) {
      config.timeout = UPLOAD_TIMEOUT_MS;
    }
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const errorCode = error.response?.data?.errors?.code;

    const isAuthEndpoint =
      originalRequest?.url?.includes(environment.login) ||
      originalRequest?.url?.includes(environment.register) ||
      originalRequest?.url?.includes(environment.refresh);

    const isLogoutEndpoint = originalRequest?.url?.includes(environment.logout);

    if (
      status === 401 &&
      !originalRequest?.skipAuth &&
      !isAuthEndpoint &&
      !isLogoutEndpoint
    ) {
      if (errorCode === "not_authenticated") {
        error._handled = true;
        redirectToLogin();
        return Promise.reject(error);
      }

      if (errorCode === "token_expired" && !originalRequest?._retry) {
        const refreshToken = getRefreshToken();
        if (!refreshToken) {
          error._handled = true;
          redirectToLogin();
          return Promise.reject(error);
        }

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then((newAccessToken) => {
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return apiClient(originalRequest);
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshRes = await refreshClient.post(
            environment.refresh,
            { refresh: refreshToken },
            { headers: { "Accept-Language": getLang() } },
          );

          // AUTH-05 returns { status_code, message, data: { access, refresh }, errors }
          const newAccess = refreshRes.data?.data?.access;
          const newRefresh = refreshRes.data?.data?.refresh;

          if (!newAccess) {
            throw new Error("Missing access token in refresh response");
          }

          updateAuthTokens({ access: newAccess, refresh: newRefresh });
          processQueue(null, newAccess);

          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          refreshError._handled = true;
          redirectToLogin();
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }
    }

    return Promise.reject(error);
  },
);

const executeRequest = async (requestFn, config = {}) => {
  try {
    const response = await requestFn();
    return {
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    const isCanceled = axios.isCancel(error);
    const isTimeout = error?.code === "ECONNABORTED";
    const isNetworkError = !error?.response && !isCanceled;

    if (!error?._handled && !isCanceled) {
      handleError(error?.response, {
        silentError: Boolean(config.silentError),
      });
    }

    return {
      status: error?.response?.status,
      data: error?.response?.data,
      isNetworkError,
      isTimeout,
      isCanceled,
    };
  }
};

export const GET = (apiPath, config = {}) =>
  executeRequest(() => apiClient.get(apiPath, config), config);

export const POST = (apiPath, requestBody, config = {}) =>
  executeRequest(() => apiClient.post(apiPath, requestBody, config), config);

export const PUT = (apiPath, requestBody, config = {}) =>
  executeRequest(() => apiClient.put(apiPath, requestBody, config), config);

export const PATCH = (apiPath, requestBody, config = {}) =>
  executeRequest(() => apiClient.patch(apiPath, requestBody, config), config);

export const DELETE = (apiPath, config = {}) =>
  executeRequest(() => apiClient.delete(apiPath, config), config);
