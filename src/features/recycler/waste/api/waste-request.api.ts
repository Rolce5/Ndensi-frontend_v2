import type { components } from '@/generated/schema';
import { API_ENDPOINTS } from '@/libs/apiEndpoint';
import { apiClient } from '@/libs/client';
import { CreateWasteRequestPayload, MyWasteRequestFilters } from '../types';

type WasteRequestListResponse =
  components['schemas']['ApiResponsePagedResponseWasteRequestResponse'];

type WasteRequestResponse =
  components['schemas']['ApiResponseWasteRequestResponse'];


export async function getMyWasteRequests(
  filters: MyWasteRequestFilters = {},
): Promise<WasteRequestListResponse['data']> {
  const response = await apiClient.get<WasteRequestListResponse>(
    API_ENDPOINTS.WASTE.MY_REQUESTS,
    {
      params: {
        status: filters.status,
        listingId: filters.listingId,
        page: filters.page ?? 0,
        size: filters.size ?? 20,
      },
    },
  );

  const data = response.data.data;

  if (!data) {
    throw new Error(
      response.data.message ||
        'The waste requests response did not include data.',
    );
  }

  return data;
}

export async function getWasteRequestById(
  requestId: string,
) {
  const response = await apiClient.get<WasteRequestResponse>(
    `${API_ENDPOINTS.WASTE.MY_REQUESTS}/${requestId}`,
  );

  const data = response.data.data;

  if (!data) {
    throw new Error(
      response.data.message ||
        'The waste request response did not include data.',
    );
  }

  return data;
}


  export async function requestWaste (
    listingId: string,
    payload: CreateWasteRequestPayload,
    idempotencyKey: string,
  ): Promise<components["schemas"]["WasteRequestResponse"]> {
    const response = await apiClient.post<
      WasteRequestResponse
    >(`${API_ENDPOINTS.WASTE.LISTINGS}/${listingId}/request`, payload, {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });

      const data = response.data.data;

  if (!data) {
    throw new Error(
      response.data.message ||
        'The waste request response did not include data.',
    );
  }

  return data;
  }