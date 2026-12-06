import { useQuery } from '@tanstack/react-query';

import { wasteApi } from '../api/waste-listing.api';

export function useWasteListing(listingId: string | null) {
  const query = useQuery({
    queryKey: ['waste-listings', 'detail', listingId],
    queryFn: () => wasteApi.getById(listingId!),
    enabled: !!listingId,
  });

  return {
    wasteListing: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}