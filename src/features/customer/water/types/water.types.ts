export type WaterType =
  | "TAP"
  | "BOREHOLE"
  | "SPRING"
  | "MINERAL"
  | "BOTTLED"
  | "OTHER";

export type WaterUrgency = "STANDARD" | "URGENT" | "EMERGENCY";

export type WaterRequestChannel =
  | "MOBILE"
  | "WEB"
  | "USSD"
  | "SMS"
  | "KIOSK"
  | "API"
  | "USSD";

export type WaterUnit = "LITRE" | "JERRICAN" | "DRUM" | "TANK";

export type WaterQuality = "PASSED" | "EXPIRED" | "NOT_TESTED";

export type PaymentMethod = "MTN_MOMO" | "ORANGE_MONEY" | "CASH";

export type WaterSort = "near" | "cheap" | "rated";

export type WaterLocation = {
  label: string;
  locality?: string;
  x?: number;
  y?: number;
};

export type WaterRequest = {
  type: WaterType;
  qty: number;
  unit: WaterUnit;
  delivery: boolean;
  loc?: WaterLocation;
  urg?: WaterUrgency;
};

export type Offering = {
  id: string;
  provider: string;
  providerType: "INDIVIDUAL" | "ORGANIZATION";
  waterType: WaterType;
  sourceName: string;
  unit: WaterUnit;
  price: number;
  deliveryFee: number;
  available: number;
  min: number;
  max: number;
  distanceM: number;
  etaMin: number;
  rating: number;
  reviews: number;
  verified: boolean;
  quality: WaterQuality;
  delivery: boolean;
  pickup: boolean;
  x: number;
  y: number;
  phone?: string;
};

export type WaterPrice = {
  qty: number;
  water: number;
  delivery: number;
  ok: boolean;
  within: boolean;
};

export type WaterOrder = {
  id: string;
  ref: string;
  provider: string;
  qty: number;
  unit: WaterUnit;
  location: string;
  payment: string;
  delivery: boolean;
  total: number;
  status: "PENDING" | "ACCEPTED" | "REJECTED" | "COMPLETED";
  createdAt: string;
};

export type CreateWaterRequestRequest = {
  customerId: string;

  waterType: WaterType;

  quantity: number;

  unit: WaterUnit;

  urgency: WaterUrgency;

  deliveryLocationId: string;

  deliveryRequired: boolean;

  channel: WaterRequestChannel;

  expiresAt: string;
};

export type WaterRequestResponse = {
  id: string
}
