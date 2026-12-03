import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client";
import {
  CreateWasteListingPayload,
  MyWasteListingFilters,
  UpdateWasteListingPayload,
  WasteListingFilters,
} from "../types";

export type PagedWasteListingsResponse =
  components["schemas"]["PagedResponseWasteListingResponse"];
export type WasteCategoryResponse =
  components["schemas"]["WasteCategoryResponse"];

  type WasteListingResponse = components["schemas"]["WasteListingResponse"];
  export type MyWasteListingsResponse =
  components["schemas"]["MyWasteListingsResponse"];


function parsePagedWasteListings(payload: unknown): PagedWasteListingsResponse {
  if (!payload || typeof payload !== "object") {
    throw new Error("The waste listings response did not include data.");
  }

  const response = payload as Record<string, unknown>;

  if (Array.isArray(response.content) || "page" in response) {
    return response as unknown as PagedWasteListingsResponse;
  }

  const data = response.data;
  if (data && typeof data === "object") {
    const pagedData = data as Record<string, unknown>;
    if (Array.isArray(pagedData.content) || "page" in pagedData) {
      return pagedData as unknown as PagedWasteListingsResponse;
    }
  }

  throw new Error("The waste listings response did not include data.");
}

export const wasteListingApi = {
  getCategories: async (): Promise<WasteCategoryResponse[]> => {
    const { data } = await apiClient.get<
      components["schemas"]["ApiResponseListWasteCategoryResponse"]
    >(API_ENDPOINTS.WASTE.CATEGORIES);

    if (!data.data) {
      throw new Error(
        data.message || "The waste categories response did not include data.",
      );
    }

    return data.data;
  },

  create: async (
    payload: CreateWasteListingPayload,
    idempotencyKey: string,
  ): Promise<components["schemas"]["WasteListingResponse"]> => {
    const { data } = await apiClient.post<
      components["schemas"]["ApiResponseWasteListingResponse"]
    >(API_ENDPOINTS.WASTE.LISTINGS, payload, {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    });

    if (!data.data?.id) {
      throw new Error("The waste listing response did not include an ID.");
    }

    return { ...data.data };
  },

  mylistings: async (
    params: MyWasteListingFilters,
  ): Promise<MyWasteListingsResponse> => {
    const { data } = await apiClient.get<MyWasteListingsResponse>(
      API_ENDPOINTS.WASTE.MY_LISTINGS,
      { params },
    );

    if (!data.listings || !data.counts) {
      throw new Error(
        "The my waste listings response is incomplete.",
      );
    }

    return data;
  },


  browseListings: async (
    params: WasteListingFilters,
  ): Promise<PagedWasteListingsResponse> => {
    const response = await apiClient.get<unknown>(
      API_ENDPOINTS.WASTE.LISTINGS,
      { params },
    );

    return parsePagedWasteListings(response.data);
  },

  getById: async (listingId: string): Promise<WasteListingResponse>  => {
    const { data } = await apiClient.get<
    components["schemas"]["ApiResponseWasteListingResponse"]
  >(`${API_ENDPOINTS.WASTE.LISTINGS}/${listingId}`);


      if (!data.data) {
    throw new Error("The waste listing response did not include data.");
  }

  return data.data;
  },

  updateListing: async (
    listingId: string,
    payload: UpdateWasteListingPayload,
  ): Promise<WasteListingResponse> => {
    const { data } = await apiClient.patch<
      components["schemas"]["ApiResponseWasteListingResponse"]
    >(`${API_ENDPOINTS.WASTE.LISTINGS}/${listingId}`, payload);

    if (!data.data?.id) {
      throw new Error("The waste listing response did not include an ID.");
    }

    return data.data;
  },
};
