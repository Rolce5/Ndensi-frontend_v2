export type ProviderType =
  | 'WATER_PROVIDER'
  | 'WASTE_PRODUCER'
  | 'RECYCLER'
  | 'PROCESSOR'
  | 'TRANSPORTER';

export type VerificationType =
  | 'IDENTITY'
  | 'BUSINESS'
  | 'TRANSPORTER'
  | 'WATER_PROVIDER';

export type VerificationSubjectType =
  | 'USER'
  | 'ORGANIZATION'
  | 'PROVIDER';

export interface CountryOption {
  id: string;
  name: string;
}

export interface OrganizationDetails {
  name: string;
  registrationNumber: string;
  countryId: string;
  locationId?: string;
}

export interface ProviderDraft {
  providerType: ProviderType;
  displayName: string;
}

export interface VerificationDraft {
  providerType?: ProviderType;
  verificationType?: VerificationType;
  documents: {
    uri: string;
    name: string;
    mimeType?: string;
  }[];
}

export interface OrganizationResponse {
  id?: string;
  name?: string;
  active?: boolean;
  services?: ProviderType[];
}

export interface ProviderResponse {
  id?: string;
  providerType?: ProviderType;
  displayName?: string;
  active?: boolean;
  verified?: boolean;
}

export interface VerificationResponse {
  id?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
}