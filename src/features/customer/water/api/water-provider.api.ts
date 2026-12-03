import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";

export type WaterMatchResponse = components["schemas"]["WaterMatchResponse"];

export const waterProviderApi = {
  getMatching: async (requestId: string): Promise<WaterMatchResponse[]> => {
    const { data } = await apiClient.get<
      components["schemas"]["ApiResponseListWaterMatchResponse"]
    >(API_ENDPOINTS.WATER.MATCHING_PROVIDERS(requestId));

    return data.data ?? [];
  },
};
