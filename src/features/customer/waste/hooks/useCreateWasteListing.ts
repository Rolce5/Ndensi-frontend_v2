import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createIdempotencyKey } from "@/utils/idempotency";
import { wasteListingApi } from "../api/waste-listing.api";
import type { CreateWasteListingPayload } from "../types";

export function useCreateWasteListing() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["create-waste-listing"],
    mutationFn: (payload: CreateWasteListingPayload) =>
      wasteListingApi.create(
        payload,
        createIdempotencyKey("ndensi-waste-listing"),
      ),
    onSuccess: (listing) => {
      if (listing.id) {
        queryClient.setQueryData(["waste-listing", listing.id], listing);
      }
      void queryClient.invalidateQueries({ queryKey: ["waste-listings"] });
    },
  });

  return {
    createListing: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}
