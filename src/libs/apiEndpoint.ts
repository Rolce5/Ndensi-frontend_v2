export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    FORGOT_PASSWORD: "/v26/forgot_password",
    ME: "/me",
    LOGOUT: "/logout",
  },
  WATER: {
    CREATE_REQUEST: "/water/requests",
    REQUEST_BY_ID: (id: string) => `/water/requests/${id}`,
    MATCHING_PROVIDERS: (id: string) => `/water/requests/${id}/matches`,
  },
} as const;
