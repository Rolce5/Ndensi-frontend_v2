import { useQuery } from "@tanstack/react-query";
import { wasteRequestApi } from "../api/waste-request.api";

export function useWasteListingRequests(listingId: string) {
  const query = useQuery({
    queryKey: ["waste-listings-request", listingId],

    queryFn: () => wasteRequestApi.listingRequests(listingId!),

    enabled: !!listingId,

    staleTime: 30 * 1000,
  });

  return {
    listingRequests: query.data ?? [],

    isLoading: query.isLoading,
    isFetching: query.isFetching,

    isError: query.isError,
    error: query.error,

    refetch: query.refetch,

    isSuccess: query.isSuccess,
  };
}
