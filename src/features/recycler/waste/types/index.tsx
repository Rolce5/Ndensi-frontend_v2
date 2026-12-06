
import type { components } from '@/generated/schema';

type WasteRequestStatus =  "PENDING" |
    "ACCEPTED"|
    "REJECTED"|
    "EXPIRED";

type WasteTransactionStatus =  
    "PENDING_FULFILLMENT"|
    "COMPLETED"|
    "CANCELLED";
    

export type MyWasteRequestFilters = {
  status?: WasteRequestStatus;
  listingId?: string;
  page?: number;
  size?: number;
};
    

export type MyWasteTransactionFilters = {
  status?: WasteTransactionStatus;
  page?: number;
  size?: number;
};


export type CreateWasteRequestPayload =
  components['schemas']['CreateWasteRequestRequest'];