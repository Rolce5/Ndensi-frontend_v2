import { useQuery } from "@tanstack/react-query";

import { wasteListingApi } from "../api/waste-listing.api";
import { MyWasteListingFilters } from "../types";

export function useUserWasteListings({
  categoryId,
  mode,
  statusGroup,
  page = 0,
  pageSize = 20,
}: MyWasteListingFilters = {}) {
  const filters: MyWasteListingFilters = {
    categoryId,
    mode,
    statusGroup,
    page,
    pageSize,
  };

  const query = useQuery({
    queryKey: [
      "my-waste-listings",
      categoryId ?? null,
      statusGroup ?? null,
      mode ?? null,
      page,
      pageSize,
    ],

    queryFn: () => wasteListingApi.mylistings(filters),

    staleTime: 30 * 1000,
  });

  return {
    listings: query.data?.listings?.content ?? [],

    counts: query.data?.counts ?? {
      open: 0,
      paused: 0,
      closed: 0,
      total: 0,
    },

    page: query.data?.listings?.page ?? page,
    size: query.data?.listings?.size ?? pageSize,

    totalElements: query.data?.listings?.totalElements ?? 0,
    totalPages: query.data?.listings?.totalPages ?? 0,

    isFirstPage: query.data?.listings?.first ?? true,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}
