import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createIdempotencyKey } from "@/utils/idempotency";
import { wasteRequestApi } from "../api/waste-request.api";

export function useAcceptRequest() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["accept-waste-request"],

    mutationFn: (requestId: string) =>
      wasteRequestApi.acceptRequest(
        requestId,
        createIdempotencyKey("ndensi-accept-request"),
      ),

    onSuccess: (transaction, requestId) => {
      if (transaction.id) {
        queryClient.setQueryData(
          ["waste-transaction", transaction.id],
          transaction,
        );
      }

      void queryClient.invalidateQueries({
        queryKey: ["waste-request", requestId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["waste-transactions"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["waste-listing"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["waste-listing-requests"],
      });
    },
  });

  return {
    acceptRequest: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}