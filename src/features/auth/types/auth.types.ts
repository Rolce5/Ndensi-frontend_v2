import type { components } from "@/generated/schema";

export type AuthStatus =
  | 'loading'
  | 'authenticated'
  | 'unauthenticated'
  | 'error';

export type LoginResponse = components["schemas"]["AuthResponse"];

export type VerificationType = 'PHONE' | 'EMAIL';

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  password: string;
};

export type RegistrationResponse = {
  userId?: string;
  phoneVerificationRequired?: boolean;
  emailVerificationRequired?: boolean;
  message?: string;
};

export type LoginRequest = components["schemas"]["LoginRequest"];

export type AuthUser = components["schemas"]["UserResponse"];

export type AuthResponse = components["schemas"]["AuthResponse"];

export type ApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};

export type VerificationRequest = {
  type: VerificationType;
  identifier: string;
  code: string;
};

export type VerificationSendRequest = {
  type: VerificationType;
  identifier: string;
};

export type PasswordForgotRequest = {
  identifier: string;
};

export type PasswordResetRequest = {
  token: string;
  newPassword: string;
};