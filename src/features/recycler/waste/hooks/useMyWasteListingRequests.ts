import { useQuery } from '@tanstack/react-query';

import { wasteApi } from '../api/waste-listing.api';

export function useMyWasteListingRequests(listingId: string | null) {
  const query = useQuery({
    queryKey: ['my-waste-listing', 'request', listingId],
    queryFn: () => wasteApi.getMyListingRequests(listingId!),
    enabled: !!listingId,
  });

  return {
    listingRequests: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}