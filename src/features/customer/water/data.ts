import type {
  Offering,
  WaterLocation,
  WaterOrder,
} from "./types/water.types";

interface MyOffer { id: string; source: string; type: string; unit: string; price: number; avail: number; min: number; max: number; pickup: boolean; delivery: boolean; active: boolean; version: number }
interface MySource { id: string; name: string; type: string; quality: 'NOT_TESTED' | 'PASSED' | 'FAILED' | 'EXPIRED'; lab?: string; expires?: string }
export const OFFERS0: MyOffer[] = [
  { id: 'mo1', source: 'Forage Tamdja', type: 'BOREHOLE', unit: 'LITER', price: 4, avail: 8000, min: 100, max: 5000, pickup: true, delivery: true, active: true, version: 3 },
  { id: 'mo2', source: 'Bottling Plant 1', type: 'BOTTLED', unit: 'BOTTLE', price: 300, avail: 400, min: 6, max: 120, pickup: true, delivery: false, active: false, version: 1 },
]
export const SOURCES0: MySource[] = [
  { id: 'ms1', name: 'Forage Tamdja', type: 'BOREHOLE', quality: 'PASSED', lab: 'LabEau Yaoundé', expires: '2026-03-14' },
  { id: 'ms2', name: 'Bottling Plant 1', type: 'BOTTLED', quality: 'EXPIRED', lab: 'LabEau Yaoundé', expires: '2025-01-10' },
]


export const OFFERINGS: Offering[] = [
  { id: 'of1', matchId: 'm1', providerId: 'p1', provider: 'Source Claire Distribution', verified: true, sourceName: 'Forage Tamdja', waterType: 'BOREHOLE', quality: 'PASSED', unit: 'LITER', price: 4, available: 8000, min: 100, max: 5000, delivery: true, pickup: true, distanceM: 900, rating: 4.7, reviews: 128, deliveryFee: 1000, x: 38, y: 44, etaMin: 25 },
  { id: 'of2', matchId: 'm2', providerId: 'p2', provider: 'Aqua Grassfields SARL', verified: true, sourceName: 'Source Bamougoum', waterType: 'SPRING', quality: 'PASSED', unit: 'LITER', price: 6, available: 12000, min: 200, max: 10000, delivery: true, pickup: false, distanceM: 2300, rating: 4.5, reviews: 86, deliveryFee: 1500, x: 70, y: 26, etaMin: 40 },
  { id: 'of3', matchId: 'm3', providerId: 'p3', provider: 'Mama Joséphine Water', verified: false, sourceName: 'Puits Banengo', waterType: 'TAP', quality: 'NOT_TESTED', unit: 'JERRYCAN', price: 150, available: 60, min: 1, max: 20, delivery: true, pickup: true, distanceM: 1400, rating: 4.1, reviews: 23, deliveryFee: 500, x: 24, y: 70, etaMin: 30 },
  { id: 'of4', matchId: 'm4', providerId: 'p4', provider: 'Mont Bamboutos Fresh', verified: true, sourceName: 'Bottling Plant 2', waterType: 'MINERAL', quality: 'PASSED', unit: 'BOTTLE', price: 350, available: 900, min: 6, max: 200, delivery: true, pickup: true, distanceM: 3600, rating: 4.8, reviews: 211, deliveryFee: 2000, x: 78, y: 66, etaMin: 55 },
  { id: 'of5', matchId: 'm5', providerId: 'p5', provider: 'Tanker Express Ouest', verified: true, sourceName: 'Forage Djeleng', waterType: 'BOREHOLE', quality: 'EXPIRED', unit: 'CUBIC_METER', price: 3500, available: 40, min: 1, max: 20, delivery: true, pickup: false, distanceM: 5200, rating: 3.9, reviews: 41, deliveryFee: 3000, x: 54, y: 84, etaMin: 70 },
]


export const WATER_TYPES = [
  { id: 'TAP', en: 'Tap water' }, { id: 'BOREHOLE', en: 'Borehole' }, { id: 'SPRING', en: 'Spring water' },
  { id: 'MINERAL', en: 'Mineral water' }, { id: 'BOTTLED', en: 'Bottled water' }, { id: 'OTHER', en: 'Other' },
] as const



export const SAVED_SEL: WaterLocation[] = [
  {
    label: "Molyko",
    locality: "Buea",
    x: 46,
    y: 52,
  },
  {
    label: "Mile 16",
    locality: "Buea",
    x: 58,
    y: 44,
  },
];

// export const OFFERINGS: Offering[] = [
//   {
//     id: "water-001",
//     provider: "FreshFlow Water",
//     providerType: "ORGANIZATION",
//     waterType: "BOREHOLE",
//     sourceName: "FreshFlow Borehole",
//     unit: "JERRICAN",
//     price: 300,
//     deliveryFee: 500,
//     available: 120,
//     min: 1,
//     max: 50,
//     distanceM: 850,
//     etaMin: 25,
//     rating: 4.8,
//     reviews: 126,
//     verified: true,
//     quality: "PASSED",
//     delivery: true,
//     pickup: true,
//     x: 42,
//     y: 40,
//     phone: "670123456",
//   },
//   {
//     id: "water-002",
//     provider: "AquaPure Services",
//     providerType: "ORGANIZATION",
//     waterType: "SPRING",
//     sourceName: "Natural Spring Source",
//     unit: "JERRICAN",
//     price: 350,
//     deliveryFee: 400,
//     available: 85,
//     min: 1,
//     max: 30,
//     distanceM: 1400,
//     etaMin: 35,
//     rating: 4.6,
//     reviews: 89,
//     verified: true,
//     quality: "PASSED",
//     delivery: true,
//     pickup: true,
//     x: 62,
//     y: 38,
//     phone: "677234567",
//   },
//   {
//     id: "water-003",
//     provider: "Molyko Water Point",
//     providerType: "INDIVIDUAL",
//     waterType: "TAP",
//     sourceName: "Community Tap",
//     unit: "JERRICAN",
//     price: 200,
//     deliveryFee: 0,
//     available: 60,
//     min: 1,
//     max: 20,
//     distanceM: 500,
//     etaMin: 15,
//     rating: 4.2,
//     reviews: 34,
//     verified: false,
//     quality: "NOT_TESTED",
//     delivery: false,
//     pickup: true,
//     x: 35,
//     y: 58,
//     phone: "679345678",
//   },
//   {
//     id: "water-004",
//     provider: "Crystal Mineral Water",
//     providerType: "ORGANIZATION",
//     waterType: "MINERAL",
//     sourceName: "Crystal Mineral Plant",
//     unit: "JERRICAN",
//     price: 600,
//     deliveryFee: 600,
//     available: 200,
//     min: 1,
//     max: 100,
//     distanceM: 2600,
//     etaMin: 45,
//     rating: 4.9,
//     reviews: 204,
//     verified: true,
//     quality: "EXPIRED",
//     delivery: true,
//     pickup: true,
//     x: 70,
//     y: 62,
//     phone: "675456789",
//   },
//   {
//     id: "water-005",
//     provider: "Community Borehole",
//     providerType: "INDIVIDUAL",
//     waterType: "BOREHOLE",
//     sourceName: "Community Borehole 02",
//     unit: "JERRICAN",
//     price: 250,
//     deliveryFee: 300,
//     available: 15,
//     min: 2,
//     max: 10,
//     distanceM: 1900,
//     etaMin: 30,
//     rating: 4.1,
//     reviews: 21,
//     verified: false,
//     quality: "NOT_TESTED",
//     delivery: true,
//     pickup: true,
//     x: 25,
//     y: 30,
//     phone: "671567890",
//   },
// ];

export const WATER_REVIEWS = [
  {
    id: "review-001",
    name: "Paul T.",
    rating: 5,
    comment: "Fast delivery and clean water.",
  },
  {
    id: "review-002",
    name: "Grace M.",
    rating: 4,
    comment: "Fair price. Driver called before arriving.",
  },
  {
    id: "review-003",
    name: "Ibrahim K.",
    rating: 3,
    comment: "Slightly late but good communication.",
  },
];

/**
 * Prototype-only order storage.
 *
 * Replace this with your order API / React Query mutation
 * when the backend order endpoint is available.
 */
const waterOrders: WaterOrder[] = [];

export function createWaterOrder(
  order: Omit<WaterOrder, "id" | "ref" | "createdAt">,
): WaterOrder {
  const created: WaterOrder = {
    ...order,
    id: `water-order-${Date.now()}`,
    ref: `NDW-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };

  waterOrders.unshift(created);

  return created;
}

export function getWaterOrder(id: string) {
  return waterOrders.find((order) => order.id === id);
}