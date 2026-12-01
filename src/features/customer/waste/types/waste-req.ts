export type WasteRequestStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED'

export interface WasteReq {
  id: string;
  listingId: string;
  requester: string;
  qty: number;
  message: string;
  status: WasteRequestStatus;
  mine?: boolean;
}
