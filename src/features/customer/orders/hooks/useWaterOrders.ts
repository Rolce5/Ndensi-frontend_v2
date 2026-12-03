import { useQuery } from "@tanstack/react-query";

import {
  type WaterOrderFilters,
  type WaterOrderPerspective,
  type WaterOrderStatus,
  type WaterOrderStatusGroup,
} from "../types";
import { waterOrderApi } from "../api/order.api";

type UseWaterOrdersParams = {
  perspective?: WaterOrderPerspective;
  statusGroup?: WaterOrderStatusGroup;
  status?: WaterOrderStatus;
  page?: number;
  pageSize?: number;
};

export function useWaterOrders({
  perspective = "CUSTOMER",
  statusGroup,
  status,
  page = 0,
  pageSize = 20,
}: UseWaterOrdersParams = {}) {
  const filters: WaterOrderFilters = {
    perspective,
    ...(statusGroup && { statusGroup }),
    ...(status && { status }),
    page,
    size: pageSize,
  };

  const query = useQuery({
    queryKey: [
      "water-orders",
      perspective,
      statusGroup ?? null,
      status ?? null,
      page,
      pageSize,
    ],

    queryFn: () => waterOrderApi.orders(filters),

    staleTime: 30 * 1000,
  });

  return {
    orders: query.data?.content ?? [],

    page: query.data?.page ?? page,
    size: query.data?.size ?? pageSize,

    totalElements: query.data?.totalElements ?? 0,
    totalPages: query.data?.totalPages ?? 0,

    isFirstPage: query.data?.first ?? true,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,

    refetch: query.refetch,
  };
}