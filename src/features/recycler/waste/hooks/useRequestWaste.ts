import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createIdempotencyKey } from "@/utils/idempotency";
import type { CreateWasteListingPayload, CreateWasteRequestPayload } from "../types";
import { requestWaste } from "../api/waste-request.api";


type RequestWasteVariables = {
  listingId: string;
  payload: CreateWasteRequestPayload;
};
export function useRequestWaste() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["create-waste-request"],
    mutationFn: ({ listingId, payload }: RequestWasteVariables) =>
      requestWaste(
        listingId,
        payload,
        createIdempotencyKey("ndensi-request-waste"),
      ),
    onSuccess: (wasteRequest) => {
     queryClient.setQueryData(
        ['waste-requests', 'detail', wasteRequest.id],
        wasteRequest,
      );

      void queryClient.invalidateQueries({
        queryKey: ['waste-requests'],
      });
    },
  });

  return {
    requestWaste: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}
