import type { components } from "@/generated/schema";

export type WasteTransactionMode = "SALE" | "FREE" | "COLLECTION_SERVICE";

export type WasteListingStatusGroup =
  | "OPEN"
  | "PAUSED"
  | "CLOSED";

export type WasteListingStatus =
  | "OPEN"
  | "PAUSED"
  | "PARTIALLY_FULFILLED"
  | "FULFILLED"
  | "CLOSED";

export interface WasteListingFilters {
  categoryId?: string;
  mode?: WasteTransactionMode;
  locationId?: string;
  radiusMeters?: number;
  page?: number;
  pageSize?: number;
}

export interface MyWasteListingFilters {
  categoryId?: string;
  mode?: WasteTransactionMode;
  statusGroup?: WasteListingStatusGroup;
  page?: number;
  pageSize?: number;
}

export interface WasteListing {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  price: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateWasteListingPayload {
  producerCustomerId: string;
  categoryId: string;
  title: string;
  description?: string;
  transactionMode: "SALE" | "FREE" | "COLLECTION_SERVICE";
  quantity: number;
  unit: "KILOGRAM" | "TONNE" | "LITER" | "CUBIC_METER" | "ITEM" | "BAG";
  locationId: string;
  currencyId?: string;
  unitPrice?: number;
  collectionFee?: number;
  pickupRequired?: boolean;
}

export type UpdateWasteListingPayload =
  components["schemas"]["UpdateWasteListingRequest"];
