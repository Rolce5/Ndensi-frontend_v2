import type { components } from '@/generated/schema';
import { apiClient } from '@/libs/client';

type CustomerResponse = components['schemas']['CustomerResponse'];
type CreateCustomerRequest = components['schemas']['CreateCustomerRequest'];

export async function createCustomerProfile(
  payload: CreateCustomerRequest,
): Promise<CustomerResponse> {
  const response = await apiClient.post<
    components['schemas']['ApiResponseCustomerResponse']
  >('/customers', payload);

  if (!response.data.data?.id) {
    throw new Error('The customer profile response did not include an ID.');
  }

  return response.data.data;
}

export async function getCurrentCustomerProfile(): Promise<CustomerResponse> {
  const response = await apiClient.get<
    components['schemas']['ApiResponseCustomerResponse']
  >('/customers/me');

  if (!response.data.data?.id) {
    throw new Error('The customer profile response did not include an ID.');
  }

  return response.data.data;
}
