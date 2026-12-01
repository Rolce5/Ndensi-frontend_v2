import { useQuery } from "@tanstack/react-query";
import { waterRequestApi } from "../api/water-request.api";


export function useWaterRequest(requestId?: string) {
  const query = useQuery({
    queryKey: ["water-request", requestId],

    queryFn: () => waterRequestApi.getById(requestId!),

    enabled: !!requestId,

    staleTime: 30 * 1000,
  });

  return {  
    request: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,

    isError: query.isError,
    error: query.error,

    refetch: query.refetch,

    isSuccess: query.isSuccess,
  };
}