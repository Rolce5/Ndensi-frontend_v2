import { useQuery } from "@tanstack/react-query";
import { wasteTransactionApi } from "../api/transaction.api";


export function useWasteTransaction(transactionId: string) {
  
  const query = useQuery({
    queryKey: [
      "waste-transaction",
      transactionId,
    ],

    queryFn: () => wasteTransactionApi.getById(transactionId),

    staleTime: 30 * 1000,
    enabled : !!transactionId
  });

  return {
    wasteTransaction: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}
