import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";
import { CreateWaterRequestRequest, WaterRequestResponse } from "../types/water.types";

export const waterRequestApi = {
  create: async (payload: CreateWaterRequestRequest,     idempotencyKey: string,
) => {
    const { data } = await apiClient.post<WaterRequestResponse>(
      API_ENDPOINTS.WATER.CREATE_REQUEST,
      payload,
       {
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      },
    );

    return data;
  },    

  getById: async (requestId: string) => {
    const { data } = await apiClient.get<WaterRequestResponse>(
      API_ENDPOINTS.WATER.REQUEST_BY_ID(requestId),
    );

    return data;
  },
};