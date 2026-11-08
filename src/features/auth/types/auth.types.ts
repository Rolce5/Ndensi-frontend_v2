export type AuthStatus =
  | 'loading'
  | 'authenticated'
  | 'unauthenticated'
  | 'error';

export type LoginResponse = {
  access_token: string;
  refresh_token?: string;
};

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

export type LoginRequest = {
  identifier: string;
  password: string;
  mfaCode?: string;
};

export type AuthUser = {
  id?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  status?: string;
  phoneVerified?: boolean;
  emailVerified?: boolean;
  roles?: string[];
};

export type AuthResponse = {
  accessToken?: string;
  refreshToken?: string;
  tokenType?: string;
  accessTokenExpiresAt?: string;
  refreshTokenExpiresAt?: string;
  user?: AuthUser;
};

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