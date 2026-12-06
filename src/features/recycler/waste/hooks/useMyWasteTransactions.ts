import { useQuery } from '@tanstack/react-query';
import { getMyWasteTransactions } from '../api/waste-transaction-api';
import { MyWasteTransactionFilters } from '../types';


export function useMyWasteTransactions({
  status,
  page = 0,
  size = 20,
}: MyWasteTransactionFilters = {}) {
  const query = useQuery({
    queryKey: [
      'waste-transactions',
      'mine',
      { page, size },
    ],
    queryFn: () => getMyWasteTransactions({ status, page, size }),
  });

  return {
    wasteTransactions: query.data?.content ?? [],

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