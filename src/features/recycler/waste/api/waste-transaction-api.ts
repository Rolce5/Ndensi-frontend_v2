import type { components } from '@/generated/schema';
import { API_ENDPOINTS } from '@/libs/apiEndpoint';
import { apiClient } from '@/libs/client';
import { MyWasteTransactionFilters } from '../types';

type WasteTransactionListResponse =
  components['schemas']['ApiResponsePagedResponseWasteTransactionResponse'];


type WasteTransactionResponse =
  components['schemas']['ApiResponseWasteTransactionResponse'];


export async function getMyWasteTransactions({status, page, size} : MyWasteTransactionFilters): Promise<WasteTransactionListResponse['data']> {
  const response = await apiClient.get<WasteTransactionListResponse>(
    API_ENDPOINTS.WASTE.MY_TRANSACTIONS,
    {
      params: {
        status,
        page: page ?? 0,
        size: size ?? 20,
      },
    },
  );

  const data = response.data.data;

  if (!data) {
    throw new Error(
      response.data.message ||
        'The waste transactions response did not include data',
    );
  }

  return data;
}


export async function getWasteTransactionById(
  transactionId: string,
): Promise<components["schemas"]["WasteTransactionResponse"]> {
  const response = await apiClient.get<WasteTransactionResponse>(
    `${API_ENDPOINTS.WASTE.MY_TRANSACTIONS}/${transactionId}`,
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