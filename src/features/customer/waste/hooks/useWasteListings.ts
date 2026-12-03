import { useQuery } from "@tanstack/react-query";

import { WasteListingFilters } from "../types";
import { wasteListingApi } from "../api/waste-listing.api";

export function useWasteListings({
  categoryId,
  mode,
  locationId,
  radiusMeters,
  page = 0,
  pageSize = 20,
}: WasteListingFilters = {}) {
  const filters: WasteListingFilters = {
    categoryId,
    mode,
    locationId,
    radiusMeters,
    page,
    pageSize,
  };

  const query = useQuery({
    queryKey: [
      "waste-listings",
      categoryId ?? null,
      mode ?? null,
      locationId ?? null,
      radiusMeters ?? null,
      page,
      pageSize,
    ],

    queryFn: () => wasteListingApi.browseListings(filters),

    staleTime: 30 * 1000,
  });

  return {
    listings: query.data?.content ?? [],

    page: query.data?.page ?? page,
    size: query.data?.size ?? pageSize,

    totalElements: query.data?.totalElements ?? 0,
    totalPages: query.data?.totalPages ?? 0,

    isFirstPage: query.data?.first ?? true,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}