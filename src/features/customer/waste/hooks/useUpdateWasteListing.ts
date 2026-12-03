import { useMutation, useQueryClient } from "@tanstack/react-query";

import { wasteListingApi } from "../api/waste-listing.api";
import type { UpdateWasteListingPayload } from "../types";

type UpdateWasteListingVariables = {
  listingId: string;
  payload: UpdateWasteListingPayload;
};

export function useUpdateWasteListing() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["update-waste-listing"],
    mutationFn: ({ listingId, payload }: UpdateWasteListingVariables) =>
      wasteListingApi.updateListing(listingId, payload),
    onSuccess: (listing) => {
      if (listing.id) {
        queryClient.setQueryData(["listing", listing.id], listing);
        queryClient.setQueryData(["waste-listing", listing.id], listing);
      }

      void queryClient.invalidateQueries({ queryKey: ["waste-listings"] });
      void queryClient.invalidateQueries({ queryKey: ["my-waste-listings"] });
    },
  });

  return {
    updateListing: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  };
}