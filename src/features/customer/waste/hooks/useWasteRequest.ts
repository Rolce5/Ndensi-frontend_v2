import { useQuery } from "@tanstack/react-query";
import { wasteRequestApi } from "../api/waste-request.api";


export function useWasteRequest(requestId: string) {
  
  const query = useQuery({
    queryKey: [
      "waste-request",
      requestId,
    ],

    queryFn: () => wasteRequestApi.getById(requestId),

    staleTime: 30 * 1000,
    enabled : !!requestId
  });

  return {
    request: query.data,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}
