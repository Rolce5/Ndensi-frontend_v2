import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";
import { isAxiosError } from "axios";
import { WaterOrderFilters } from "../types";

function getApiErrorMessage(error: unknown, fallback: string): Error {
  if (isAxiosError(error)) {
    const payload = error.response?.data;

    if (typeof payload === "string" && payload.trim()) {
      return new Error(payload.trim());
    }

    if (payload && typeof payload === "object") {
      const response = payload as Record<string, unknown>;

      const nestedData =
        response.data && typeof response.data === "object"
          ? (response.data as Record<string, unknown>)
          : undefined;

      const message =
        (typeof response.message === "string" && response.message) ||
        (typeof response.error === "string" && response.error) ||
        (typeof nestedData?.message === "string" && nestedData.message) ||
        (typeof nestedData?.error === "string" && nestedData.error);

      if (message) {
        return new Error(message);
      }
    }

    if (error.message) {
      return new Error(error.message);
    }
  }

  return new Error(error instanceof Error ? error.message : fallback);
}

export type PagedWaterOrdersResponse =
  components["schemas"]["PagedResponseWaterOrderResponse"];


export const waterOrderApi = {
  orders: async (
    params: WaterOrderFilters,
  ): Promise<PagedWaterOrdersResponse> => {
    if (params.status && params.statusGroup) {
      throw new Error(
        "Provide either a specific status or a status group, not both.",
      );
    }

    try {
      const response = await apiClient.get<
        components["schemas"]["ApiResponsePagedResponseWaterOrderResponse"]
      >(API_ENDPOINTS.WATER.ORDERS, {
        params,
      });

      if (!response.data.data) {
        throw new Error(
          "The water orders response did not include data.",
        );
      }

      return response.data.data;
    } catch (error) {
      throw getApiErrorMessage(error, "Unable to load water orders.");
    }
  },

  getById: async (orderId: string) => {
    try {
      const response = await apiClient.get<
        components["schemas"]["ApiResponseWaterOrderResponse"]
      >(API_ENDPOINTS.WATER.ORDER_BY_ID(orderId));

      if (!response.data.data) {
        throw new Error(
          "The water order response did not include data.",
        );
      }

      return response.data.data;
    } catch (error) {
      throw getApiErrorMessage(error, "Unable to load the water order.");
    }
  },
};