import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";
import type { components } from "@/generated/schema";
import type {
  CreateWaterRequestRequest,
  WaterRequestResponse,
} from "../types/water.types";

export const waterRequestApi = {
  create: async (
    payload: CreateWaterRequestRequest,
    idempotencyKey: string,
  ): Promise<WaterRequestResponse & { id: string }> => {
    const { data } = await apiClient.post<
      components["schemas"]["ApiResponseWaterRequestResponse"]
    >(
      API_ENDPOINTS.WATER.CREATE_REQUEST,
      payload,
      {
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      },
    );

    if (!data.data?.id) {
      throw new Error("The water request response did not include an ID.");
    }

    return { ...data.data, id: data.data.id };
  },

  getById: async (requestId: string) => {
    const { data } = await apiClient.get<
      components["schemas"]["ApiResponseWaterRequestResponse"]
    >(
      API_ENDPOINTS.WATER.REQUEST_BY_ID(requestId),
    );

    if (!data.data) {
      throw new Error("The water request response did not include data.");
    }

    return data.data;
  },
};