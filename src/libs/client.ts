import {
  create,
  isAxiosError,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

import { API_ENDPOINTS } from './apiEndpoint';
import { tokenStorage } from './token-storage';
import { getActiveWorkspaceId } from './workspace-session';

type RetryableConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const WORKSPACE_HEADER = 'X-Active-Workspace';

let refreshPromise: Promise<string> | null = null;

let authFailureHandler:
  | (() => void | Promise<void>)
  | null = null;

export function setAuthFailureHandler(
  handler: (() => void | Promise<void>) | null,
) {
  authFailureHandler = handler;
}

/**
 * Normalize API errors into regular Error instances.
 */
export type ApiError = Error & {
  status?: number;
  fieldErrors?: Record<string, string[]>;
};

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Request failed.',
): ApiError {
  if (isAxiosError(error)) {
    const payload = error.response?.data as
      | Record<string, unknown>
      | undefined;

    const nestedData =
      payload?.data && typeof payload.data === 'object'
        ? (payload.data as Record<string, unknown>)
        : undefined;

    const rawErrors = payload?.errors;

    const fieldErrors: Record<string, string[]> = {};

    if (rawErrors && typeof rawErrors === 'object') {
      for (const [field, value] of Object.entries(rawErrors)) {
        const messages = Array.isArray(value) ? value : [value];

        fieldErrors[field] = messages.filter(
          (message): message is string =>
            typeof message === 'string' &&
            message.trim().length > 0,
        );
      }
    }

    const candidates = [
      payload?.message,
      payload?.error,
      payload?.detail,
      nestedData?.message,
      nestedData?.error,
      nestedData?.detail,
    ];

    const message = candidates.find(
      (candidate): candidate is string =>
        typeof candidate === 'string' &&
        candidate.trim().length > 0,
    );

    const apiError = new Error(
      message ??
        (typeof error.response?.data === 'string'
          ? error.response.data
          : error.message || fallback),
    ) as ApiError;

    apiError.status = error.response?.status;
    apiError.fieldErrors = fieldErrors;

    return apiError;
  }

  return Object.assign(
    new Error(
      error instanceof Error && error.message
        ? error.message
        : fallback,
    ),
    {
      fieldErrors: {},
    },
  );
}

/**
 * Refresh the access token.
 *
 * Concurrent 401 responses share one refresh request.
 */
async function refreshAccessToken(): Promise<string> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const refreshToken = await tokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error('A refresh token is not available.');
    }

    const refreshClient = create({
      baseURL: process.env.EXPO_PUBLIC_API_URL,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    const { data } = await refreshClient.post<{
      success?: boolean;
      message?: string;
      data?: {
        accessToken?: string;
        refreshToken?: string;
      };
    }>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refreshToken },
    );

    const authData = data.data;
    const accessToken = authData?.accessToken;

    if (!accessToken) {
      throw new Error(
        data.message ||
          'The refresh response did not include an access token.',
      );
    }

    await tokenStorage.setTokens(
      accessToken,
      authData?.refreshToken,
    );

    return accessToken;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

/**
 * Main API client.
 */
export const apiClient = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

/**
 * Attach authentication and active workspace information.
 */
apiClient.interceptors.request.use(async (config) => {
  const [accessToken, workspaceId] = await Promise.all([
    tokenStorage.getAccessToken(),
    getActiveWorkspaceId(),
  ]);

  if (accessToken) {
    config.headers.set(
      'Authorization',
      `Bearer ${accessToken}`,
    );
  } else {
    config.headers.delete('Authorization');
  }

  if (workspaceId) {
    config.headers.set(
      WORKSPACE_HEADER,
      workspaceId,
    );
  } else {
    config.headers.delete(WORKSPACE_HEADER);
  }

  return config;
});

/**
 * Handle authentication errors and refresh expired access tokens.
 */
apiClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const config = error.config as RetryableConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !config ||
      config._retry
    ) {
      return Promise.reject(getApiErrorMessage(error));
    }

    // Do not attempt to refresh the refresh-token endpoint itself.
    if (
      config.url?.endsWith(API_ENDPOINTS.AUTH.REFRESH)
    ) {
      await tokenStorage.clearTokens();
      await authFailureHandler?.();

      return Promise.reject(
        getApiErrorMessage(
          error,
          'Unable to refresh your session.',
        ),
      );
    }

    config._retry = true;

    try {
      const accessToken = await refreshAccessToken();

      config.headers.set(
        'Authorization',
        `Bearer ${accessToken}`,
      );

      // Re-run the request through the normal interceptors.
      return apiClient(config);
    } catch (refreshError) {
      await tokenStorage.clearTokens();
      await authFailureHandler?.();

      return Promise.reject(
        getApiErrorMessage(
          refreshError,
          'Unable to refresh your session.',
        ),
      );
    }
  },
);