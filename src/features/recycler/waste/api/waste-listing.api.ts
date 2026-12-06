import { WasteListingFilters } from "@/features/customer/waste/types";
import type { components } from "@/generated/schema";
import { API_ENDPOINTS } from "@/libs/apiEndpoint";
import { apiClient } from "@/libs/client"

export type PagedWasteListingsResponse =
  components["schemas"]["PagedResponseWasteListingResponse"];

  type WasteListingResponse = components["schemas"]["WasteListingResponse"];


type WasteRequestResponse =
  components['schemas']['ApiResponseWasteRequestResponse'];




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

export const wasteApi = {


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

  getMyListingRequests: async (listingId: string): Promise<WasteRequestResponse>  => {
    const { data } = await apiClient.get<
    components["schemas"]["ApiResponseWasteRequestResponse"]
  >(`${API_ENDPOINTS.WASTE.LISTINGS}/${listingId}/requests`);


      if (!data.data) {
    throw new Error("The waste listing request response did not include data.");
  }

  return data.data;
  },
};
