import { apiClient } from "@/libs/client";
import type {
  RegisterRequest,
  RegistrationResponse,
  LoginRequest,
  AuthResponse,
  AuthUser,
  ApiResponse,
  LoginResponse,
  VerificationRequest,
  VerificationSendRequest,
  PasswordForgotRequest,
  PasswordResetRequest,
} from '../types/auth.types';

import { API_ENDPOINTS } from "@/libs/apiEndpoint";

// export const authApi = {
//   login: async (payload: LoginRequest): Promise<LoginResponse> => {
//     const { data } = await apiClient.post<LoginResponse>(
//       API_ENDPOINTS.AUTH.LOGIN,
//       payload,
//     );

//     return data;
//   },

//   getCurrentUser: async (): Promise<AuthUser> => {
//     const { data } = await apiClient.get<AuthUser>(API_ENDPOINTS.AUTH.ME);

//     return data;
//   },
// };

export const authApi = {
  register: async (payload: RegisterRequest) => {
    const { data } = await apiClient.post<RegistrationResponse>(
      '/auth/register',
      payload,
    );

    return data;
  },

  login: async (payload: LoginRequest) => {
    const { data } = await apiClient.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      payload,
    );

    return data.data;
  },

  getCurrentUser: async () => {
    const { data } = await apiClient.get<ApiResponse<AuthUser>>(
      '/user/me',
    );

    return data.data;
  },

  sendVerification: async (payload: VerificationSendRequest) => {
    await apiClient.post(
      '/auth/verification/send',
      payload,
    );
  },

  verify: async (payload: VerificationRequest) => {
    await apiClient.post(
      '/auth/verification/verify',
      payload,
    );
  },

  resendVerification: async (payload: VerificationSendRequest) => {
    await apiClient.post(
      '/auth/verification/resend',
      payload,
    );
  },

  forgotPassword: async (payload: PasswordForgotRequest) => {
    await apiClient.post(
      '/auth/forgot-password',
      payload,
    );
  },

  resetPassword: async (payload: PasswordResetRequest) => {
    await apiClient.post(
      '/auth/reset-password',
      payload,
    );
  },
};
