import { useQuery } from "@tanstack/react-query";

import { wasteListingApi } from "../api/waste-listing.api";

export function useWasteCategories() {
  const query = useQuery({
    queryKey: ["waste-categories"],
    queryFn: () => wasteListingApi.getCategories(),
    staleTime: 5 * 60 * 1000,
  });

  return {
    categories: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
