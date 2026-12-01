export type ListingStatus = 'OPEN' | 'PAUSED' | 'PARTIALLY_FULFILLED' | 'FULFILLED' | 'CLOSED'
export type WasteUnit = 'KILOGRAM' | 'TONNE' | 'LITER' | 'CUBIC_METER' | 'ITEM' | 'BAG'
export type TransactionMode = 'SALE' | 'FREE' | 'COLLECTION_SERVICE'

export interface Listing {
  id: string;
  title: string;
  category: string;
  mode: TransactionMode;
  qty: number;
  avail: number;
  unit: WasteUnit;
  price: number;
  fee: number;
  status: ListingStatus;
  location: string;
  condition: string;
  producer: string;
  pickupRequired: boolean;
  x: number;
  y: number;
  distanceKm: number;
  desc?: string;
  mine?: boolean;
}
