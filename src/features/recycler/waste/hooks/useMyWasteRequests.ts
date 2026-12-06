import { useQuery } from '@tanstack/react-query';

import { getMyWasteRequests } from '../api/waste-request.api';
import { MyWasteRequestFilters } from '../types';

export function useMyWasteRequests({
  page = 0,
  size = 20,
}: MyWasteRequestFilters = {}) {
  const query = useQuery({
    queryKey: ['waste-requests', 'mine', { page, size }],
    queryFn: () => getMyWasteRequests({ page, size }),
  });

  return {
    wasteRequests: query.data?.content ?? [],

    pagination: query.data
      ? {
          page: query.data.page,
          size: query.data.size,
          totalElements: query.data.totalElements,
          totalPages: query.data.totalPages,
          first: query.data.first,
          last: query.data.last,
        }
      : undefined,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}