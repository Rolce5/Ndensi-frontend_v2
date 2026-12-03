
export type WaterOrderStatus =
  | "PENDING_PROVIDER_ACCEPTANCE"
  | "ACCEPTED"
  | "REJECTED"
  | "CANCELLED"
  | "EXPIRED";


  export type WaterOrderPerspective = "CUSTOMER" | "PROVIDER";
  
  export type WaterOrderStatusGroup = "ACTIVE" | "PAST";
  
  export type WaterOrderFilters = {
    perspective: WaterOrderPerspective;
    statusGroup?: WaterOrderStatusGroup;
    status?: WaterOrderStatus;
    page: number;
    size: number;
  };