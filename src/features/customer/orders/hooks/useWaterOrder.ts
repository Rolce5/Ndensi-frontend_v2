import { useQuery } from "@tanstack/react-query";
import { waterOrderApi } from "../api/order.api";

export function useWaterOrder(orderId?: string) {
  const query = useQuery({
    queryKey: ["water-order", orderId],

    queryFn: () => waterOrderApi.getById(orderId!),

    enabled: !!orderId,

    staleTime: 30 * 1000,
  });

  return {
    order: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,

    isError: query.isError,
    error: query.error,

    refetch: query.refetch,

    isSuccess: query.isSuccess,
  };
}
