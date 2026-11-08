
import type {
  OrganizationDetails,
  ProviderDraft,
  ProviderResponse,
  OrganizationResponse,
  VerificationType,
  VerificationResponse,
} from '../types/organization.types';
import type { components } from '@/generated/schema';
import { apiClient } from '@/libs/client';

export async function getCountries() {
  const response = await apiClient.get<
    components['schemas']['ApiResponseListCountryResponse']
  >('/countries');

  return (response.data.data ?? []).flatMap(country =>
    country.id && country.name
      ? [{ id: country.id, name: country.name }]
      : [],
  );
}

export async function createOrganization(
  data: OrganizationDetails & {
    services: ProviderDraft['providerType'][];
  },
): Promise<OrganizationResponse & { id: string }> {
  const payload: components['schemas']['CreateOrganizationRequest'] = {
    name: data.name,
    registrationNumber: data.registrationNumber || undefined,
    countryId: data.countryId,
    locationId: data.locationId || undefined,
    services: data.services,
  };
  const response = await apiClient.post<
    components['schemas']['ApiResponseOrganizationResponse']
  >('/organizations', payload);

  const organization = response.data.data;

  if (!organization?.id) {
    throw new Error('The organization response did not include an ID.');
  }

  return { ...organization, id: organization.id };
}

export async function createProvider(
  organizationId: string,
  provider: ProviderDraft,
): Promise<ProviderResponse & { id: string }> {
  const payload: components['schemas']['CreateProviderRequest'] = {
    ownerType: 'ORGANIZATION',
    organizationId,
    providerType: provider.providerType,
    displayName: provider.displayName,
  };
  const response = await apiClient.post<
    components['schemas']['ApiResponseProviderResponse']
  >('/providers', payload);

  const createdProvider = response.data.data;

  if (!createdProvider?.id) {
    throw new Error('The provider response did not include an ID.');
  }

  return { ...createdProvider, id: createdProvider.id };
}

export async function createProviderVerification(
  providerId: string,
  verificationType: VerificationType,
): Promise<VerificationResponse & { id: string }> {
  const payload: components['schemas']['CreateVerificationRequest'] = {
    subjectType: 'PROVIDER',
    subjectId: providerId,
    verificationType,
  };
  const response = await apiClient.post<
    components['schemas']['ApiResponseVerificationResponse']
  >('/verifications', payload);

  const verification = response.data.data;

  if (!verification?.id) {
    throw new Error('The verification response did not include an ID.');
  }

  return { ...verification, id: verification.id };
}

export async function uploadVerificationDocument(
  verificationId: string,
  file: {
    uri: string;
    name: string;
    mimeType?: string;
  },
) {
  const formData = new FormData();

  formData.append('file', {
    uri: file.uri,
    name: file.name,
    type: file.mimeType ?? 'application/octet-stream',
  } as unknown as Blob);

  const response = await apiClient.post(
    `/verifications/${verificationId}/documents`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
}