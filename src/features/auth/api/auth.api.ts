import { apiClient } from "@/libs/client";
import type { components } from "@/generated/schema";
import type {
  RegisterRequest,
  RegistrationResponse,
  LoginRequest,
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
      API_ENDPOINTS.AUTH.REGISTER,
      payload,
    );
    return data;
  },

  login: async (payload: LoginRequest) => {
    const { data } = await apiClient.post<
      components["schemas"]["ApiResponseAuthResponse"]
    >(
      API_ENDPOINTS.AUTH.LOGIN,
      payload,
    );

    if (!data.data) {
      throw new Error('The login response did not include authentication data.');
    }

    return data.data;
  },

  getCurrentUser: async () => {
    const { data } = await apiClient.get<
      components["schemas"]["ApiResponseUserResponse"]
    >(
      API_ENDPOINTS.AUTH.ME,
    );

    if (!data.data) {
      throw new Error('The current-user response did not include user data.');
    }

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
