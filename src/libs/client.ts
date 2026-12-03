import {
  create,
  isAxiosError,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import { API_ENDPOINTS } from "./apiEndpoint";
import { tokenStorage } from "./token-storage";

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export function getApiErrorMessage(
  error: unknown,
  fallback = "Request failed.",
): Error {
  if (isAxiosError(error)) {
    const payload: unknown = error.response?.data;

    if (typeof payload === "string" && payload.trim()) {
      return new Error(payload.trim());
    }

    if (payload && typeof payload === "object") {
      const responsePayload = payload as Record<string, unknown>;
      const nestedData =
        responsePayload.data && typeof responsePayload.data === "object"
          ? (responsePayload.data as Record<string, unknown>)
          : undefined;

      const candidates = [
        responsePayload.message,
        responsePayload.error,
        responsePayload.detail,
        typeof nestedData === "object" ? nestedData?.message : undefined,
        typeof nestedData === "object" ? nestedData?.error : undefined,
        typeof nestedData === "object" ? nestedData?.detail : undefined,
      ];

      const message = candidates.find(
        (candidate): candidate is string =>
          typeof candidate === "string" && candidate.trim().length > 0,
      );

      if (message) {
        return new Error(message);
      }

      if (error.message) {
        return new Error(error.message);
      }
    }

    if (error.message) {
      return new Error(error.message);
    }
  }

  return new Error(
    error instanceof Error && error.message ? error.message : fallback,
  );
}

let refreshPromise: Promise<string> | null = null;
let authFailureHandler: (() => void | Promise<void>) | null = null;

export function setAuthFailureHandler(
  handler: (() => void | Promise<void>) | null,
) {
  authFailureHandler = handler;
}

async function refreshAccessToken() {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const refreshToken = await tokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error("A refresh token is not available.");
    }

    const refreshClient = create({
      baseURL: process.env.EXPO_PUBLIC_API_URL,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    const { data } = await refreshClient.post<{
      success?: boolean;
      message?: string;
      data?: {
        accessToken?: string;
        refreshToken?: string;
      };
    }>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken });

    const authData = data.data;
    const accessToken = authData?.accessToken;

    if (!accessToken) {
      throw new Error(
        data.message || "The refresh response did not include an access token.",
      );
    }

    await tokenStorage.setTokens(accessToken, authData?.refreshToken);
    return accessToken;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export const apiClient = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Attach the access token to requests.
apiClient.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle common API errors.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetryableConfig | undefined;

    if (error.response?.status === 401 && config && !config._retry) {
      if (config.url?.endsWith(API_ENDPOINTS.AUTH.REFRESH)) {
        await tokenStorage.clearTokens();
        await authFailureHandler?.();
        return Promise.reject(
          getApiErrorMessage(error, "Unable to refresh your session."),
        );
      }

      config._retry = true;

      try {
        const accessToken = await refreshAccessToken();
        config.headers.Authorization = `Bearer ${accessToken}`;
        return apiClient(config);
      } catch (refreshError) {
        await tokenStorage.clearTokens();
        await authFailureHandler?.();
        return Promise.reject(
          getApiErrorMessage(refreshError, "Unable to refresh your session."),
        );
      }
    }

    return Promise.reject(getApiErrorMessage(error));
  },
);
