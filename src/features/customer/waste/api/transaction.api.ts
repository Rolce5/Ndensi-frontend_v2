import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";

  type WasteTransactionResponse = components["schemas"]["WasteTransactionResponse"];
  type WasteTransactionApiResponse = components["schemas"]["ApiResponseWasteTransactionResponse"];

export const wasteTransactionApi = {
  getTransactions: async (listingId: string): Promise<WasteTransactionResponse> => {
    const { data } = await apiClient.get<WasteTransactionApiResponse>(API_ENDPOINTS.WASTE.TRANSACTION(listingId));

    if (!data.data) {
      throw new Error(
        data.message || "The waste categories response did not include data.",
      );
    }

    return data.data;
  },

   getById: async (transactionId: string): Promise<WasteTransactionResponse>  => {
      const { data } = await apiClient.get<WasteTransactionApiResponse>(API_ENDPOINTS.WASTE.TRANSACTION(transactionId));
  
  
        if (!data.data) {
      throw new Error("The waste listing response did not include data.");
    }
  
    return data.data;
    },

};
