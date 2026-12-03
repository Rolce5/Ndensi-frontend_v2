import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";

  export type WasteListingRequestsResponse =
  components["schemas"]["WasteRequestListApiResponse"];

  export type WasteRequestsResponse =
  components["schemas"]["WasteRequestResponse"];

  export type WasteRequestResponse =
  components["schemas"]["WasteRequestResponse"];

  type WasteRequestApiResponse =
  components["schemas"]["ApiResponseWasteRequestResponse"];

  export type WasteTransactionResponse =
  components["schemas"]["WasteTransactionResponse"];

export const wasteRequestApi = {
 

 listingRequests: async (
    listingId: string,
 ): Promise<WasteRequestsResponse[]> => {
    const { data } = await apiClient.get<WasteListingRequestsResponse>(
      API_ENDPOINTS.WASTE.WASTE_REQUESTS(listingId),
    );

    if (!data.data) {
      throw new Error(
        data.message || "The listing requests response did not include data.",
      );
    }

    return data.data;
  },


  getById: async (requestId: string): Promise<WasteRequestResponse> => {
    const { data } = await apiClient.get<WasteRequestApiResponse>(
      API_ENDPOINTS.WASTE.WASTE_REQUEST(requestId),
    );

    if (!data.data) {
      throw new Error("The waste request response did not include data.");
    }

    return data.data;
  },

  acceptRequest: async (requestId: string,  idempotencyKey: string,): Promise<WasteTransactionResponse> => {
    const { data } = await apiClient.post<WasteTransactionResponse>(API_ENDPOINTS.WASTE.ACCEPT_REQUEST(requestId), {}, {
       headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });

    if (!data) {
      throw new Error("The waste request response did not include data.");
    }

    return data;
  },

  rejectRequest: async (requestId: string,  idempotencyKey: string,): Promise<WasteTransactionResponse> => {
    const { data } = await apiClient.post<WasteTransactionResponse>(API_ENDPOINTS.WASTE.REJECT_REQUEST(requestId), {}, {
       headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });

    if (!data) {
      throw new Error("The waste request response did not include data.");
    }

    return data;
  },
};
