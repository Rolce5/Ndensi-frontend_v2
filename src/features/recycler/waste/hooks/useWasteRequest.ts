import { useQuery } from '@tanstack/react-query';

import { getWasteRequestById } from '../api/waste-request.api';

export function useWasteRequest(requestId: string | null) {
  const query = useQuery({
    queryKey: ['waste-requests', 'detail', requestId],
    queryFn: () => getWasteRequestById(requestId!),
    enabled: !!requestId,
  });

  return {
    wasteRequest: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}