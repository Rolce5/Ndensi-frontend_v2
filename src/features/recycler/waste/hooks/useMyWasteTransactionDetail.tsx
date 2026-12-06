import { useQuery } from '@tanstack/react-query';

import { getWasteTransactionById } from '../api/waste-transaction-api';

export function useMyWasteTransactionDetail(transactionId: string | null) {
  const query = useQuery({
    queryKey: ['waste-transactions', 'detail', transactionId],
    queryFn: () => getWasteTransactionById(transactionId!),
    enabled: !!transactionId,
  });

  return {
    transaction: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}