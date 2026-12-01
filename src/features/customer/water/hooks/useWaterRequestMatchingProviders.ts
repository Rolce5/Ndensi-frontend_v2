import { useQuery } from "@tanstack/react-query";

import { waterProviderApi } from "../services/waterProvider.api";


export function useWaterRequestMatchingProviders(requestId?: string) {
  const query = useQuery({
    queryKey: ["water-providers", requestId],

    queryFn: () => waterProviderApi.getMatching(requestId!),

    enabled: !!requestId,

    staleTime: 30 * 1000,
  });

  return {
    providers: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isEmpty: !query.isLoading && !query.isError && query.data?.length === 0,
  };
}