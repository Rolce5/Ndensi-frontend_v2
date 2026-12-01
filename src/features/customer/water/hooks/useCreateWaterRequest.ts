import { useMutation, useQueryClient } from "@tanstack/react-query";
import { waterRequestApi } from "../api/water-request.api";
import { CreateWaterRequestRequest } from "../types/water.types";
import { createIdempotencyKey } from "@/utils/idempotency";

export function useCreateWaterRequest() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["create-water-request"],

    mutationFn: (payload: CreateWaterRequestRequest) =>
      waterRequestApi.create(
        payload,
        createIdempotencyKey("ndensi-water-request"),
      ),

    onSuccess: (request) => {
      queryClient.setQueryData(
        ["water-request", request.id],
        request,
      );

      queryClient.invalidateQueries({
        queryKey: ["water-requests"],
      });
    },
  });

  return {
    createRequest: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
    isError: mutation.isError,
    isSuccess: mutation.isSuccess,
    data: mutation.data,
    reset: mutation.reset,
  };
}