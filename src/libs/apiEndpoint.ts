export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    FORGOT_PASSWORD: "/v26/forgot_password",
    ME: "/me",
    LOGOUT: "/logout",
  },
  WATER: {
    CREATE_REQUEST: "/water/requests",
    REQUEST_BY_ID: (id: string) => `/water/requests/${id}`,
    MATCHING_PROVIDERS: (id: string) => `/water/requests/${id}/matches`,
    ORDERS: `/water/orders`,
    ORDER_BY_ID: (id: string) => `/water/orders/${id}`,
  },
  WASTE: {
    LISTINGS: "/waste/listings",
    MY_LISTINGS: "/waste/listings/mine",
    CATEGORIES: "/waste/categories",
    WASTE_REQUESTS: (id: string) => `/waste/listings/${id}/requests`,
    WASTE_REQUEST: (id: string) => `/waste/requests/${id}`,
    MY_REQUESTS: "/waste/requests/mine",
    MY_TRANSACTIONS: "/waste/transactions/mine",
    TRANSACTION: (id: string) => `/waste/transactions/${id}`,
    ACCEPT_REQUEST: (id: string) => `/waste/requests/${id}/accept`,
    REJECT_REQUEST: (id: string) => `/waste/requests/${id}/reject`,
  },
} as const;
