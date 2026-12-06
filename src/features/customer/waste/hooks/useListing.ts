import { useQuery } from "@tanstack/react-query";

import { wasteListingApi } from "../api/waste-listing.api";

export function useListing(listingId: string) {
  
  const query = useQuery({
    queryKey: [
      "listing",
      listingId,
    ],

    queryFn: () => wasteListingApi.getById(listingId),

    staleTime: 30 * 1000,
    enabled : !!listingId
  });

  return {
    listing: query.data,

    isLoading: query.isLoading,   
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}
