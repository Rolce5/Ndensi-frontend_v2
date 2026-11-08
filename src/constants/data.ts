// import type { Job, Listing, Loc, Offering, RoleId, WasteReq, WasteTx, WaterOrder } from './types'

import { RoleId } from "@/types/role-id";

// PROTOTYPE DATA — fictional records shaped after schema.ts. Not real backend data.
// export const CURRENCY = 'XAF'
// export const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/\u202f|\u00a0/g, ' ') + ' ' + CURRENCY

// export const SAVED_LOCS: Loc[] = [
//   { id: 'loc1', label: 'Home', locality: 'Tamdja, Bafoussam', landmark: 'Opposite the pharmacy', lat: 5.4737, lng: 10.4179 },
//   { id: 'loc2', label: 'Shop', locality: 'Marché A, Bafoussam', landmark: 'Next to the bus stop', lat: 5.4781, lng: 10.4212 },
//   { id: 'loc3', label: 'Family house', locality: 'Banengo, Bafoussam', lat: 5.4655, lng: 10.4098 },
// ]

// export const WATER_TYPES = [
//   { id: 'TAP', en: 'Tap water' }, { id: 'BOREHOLE', en: 'Borehole' }, { id: 'SPRING', en: 'Spring water' },
//   { id: 'MINERAL', en: 'Mineral water' }, { id: 'BOTTLED', en: 'Bottled water' }, { id: 'OTHER', en: 'Other' },
// ] as const

// export const OFFERINGS: Offering[] = [
//   { id: 'of1', matchId: 'm1', providerId: 'p1', provider: 'Source Claire Distribution', verified: true, sourceName: 'Forage Tamdja', waterType: 'BOREHOLE', quality: 'PASSED', unit: 'LITER', price: 4, available: 8000, min: 100, max: 5000, delivery: true, pickup: true, distanceM: 900, rating: 4.7, reviews: 128, deliveryFee: 1000, x: 38, y: 44, etaMin: 25 },
//   { id: 'of2', matchId: 'm2', providerId: 'p2', provider: 'Aqua Grassfields SARL', verified: true, sourceName: 'Source Bamougoum', waterType: 'SPRING', quality: 'PASSED', unit: 'LITER', price: 6, available: 12000, min: 200, max: 10000, delivery: true, pickup: false, distanceM: 2300, rating: 4.5, reviews: 86, deliveryFee: 1500, x: 70, y: 26, etaMin: 40 },
//   { id: 'of3', matchId: 'm3', providerId: 'p3', provider: 'Mama Joséphine Water', verified: false, sourceName: 'Puits Banengo', waterType: 'TAP', quality: 'NOT_TESTED', unit: 'JERRYCAN', price: 150, available: 60, min: 1, max: 20, delivery: true, pickup: true, distanceM: 1400, rating: 4.1, reviews: 23, deliveryFee: 500, x: 24, y: 70, etaMin: 30 },
//   { id: 'of4', matchId: 'm4', providerId: 'p4', provider: 'Mont Bamboutos Fresh', verified: true, sourceName: 'Bottling Plant 2', waterType: 'MINERAL', quality: 'PASSED', unit: 'BOTTLE', price: 350, available: 900, min: 6, max: 200, delivery: true, pickup: true, distanceM: 3600, rating: 4.8, reviews: 211, deliveryFee: 2000, x: 78, y: 66, etaMin: 55 },
//   { id: 'of5', matchId: 'm5', providerId: 'p5', provider: 'Tanker Express Ouest', verified: true, sourceName: 'Forage Djeleng', waterType: 'BOREHOLE', quality: 'EXPIRED', unit: 'CUBIC_METER', price: 3500, available: 40, min: 1, max: 20, delivery: true, pickup: false, distanceM: 5200, rating: 3.9, reviews: 41, deliveryFee: 3000, x: 54, y: 84, etaMin: 70 },
// ]

// export const WASTE_CATEGORIES = [
//   { code: 'PLASTIC_PET', en: 'PET plastic', icon: 'Package' },
//   { code: 'METAL', en: 'Scrap metal', icon: 'Wrench' },
//   { code: 'PAPER', en: 'Paper and cardboard', icon: 'FileText' },
//   { code: 'GLASS', en: 'Glass', icon: 'Wine' },
//   { code: 'ORGANIC', en: 'Organic waste', icon: 'Leaf' },
//   { code: 'E_WASTE', en: 'Electronic waste', icon: 'Cpu' },
// ]

// export const LISTINGS: Listing[] = [
//   { id: 'l1', title: 'Clean PET bottles, sorted', category: 'PLASTIC_PET', mode: 'SALE', qty: 250, avail: 250, unit: 'KILOGRAM', price: 120, fee: 0, status: 'OPEN', location: 'Marché B, Bafoussam', condition: 'Clean', producer: 'Restaurant Le Palmier', pickupRequired: true, x: 30, y: 40, distanceKm: 1.2 },
//   { id: 'l2', title: 'Cardboard from market stalls', category: 'PAPER', mode: 'FREE', qty: 80, avail: 80, unit: 'KILOGRAM', price: 0, fee: 0, status: 'OPEN', location: 'Marché A, Bafoussam', condition: 'Mixed', producer: 'Marché A Traders', pickupRequired: true, x: 62, y: 30, distanceKm: 2.1 },
//   { id: 'l3', title: 'Vegetable and fruit peels', category: 'ORGANIC', mode: 'COLLECTION_SERVICE', qty: 15, avail: 15, unit: 'BAG', price: 0, fee: 2500, status: 'OPEN', location: 'Tamdja, Bafoussam', condition: 'Fresh', producer: 'Hôtel Ndensi Palace', pickupRequired: true, x: 45, y: 62, distanceKm: 0.8 },
//   { id: 'l4', title: 'Aluminium cans', category: 'METAL', mode: 'SALE', qty: 1.2, avail: 0.7, unit: 'TONNE', price: 450000, fee: 0, status: 'PARTIALLY_FULFILLED', location: 'Djeleng, Bafoussam', condition: 'Crushed', producer: 'Bar Le Relais', pickupRequired: true, x: 78, y: 58, distanceKm: 3.4 },
//   { id: 'l5', title: 'Broken phones and chargers', category: 'E_WASTE', qty: 40, avail: 40, unit: 'ITEM', mode: 'FREE', price: 0, fee: 0, status: 'OPEN', location: 'Banengo, Bafoussam', condition: 'Damaged', producer: 'Atelier Tech Banengo', pickupRequired: false, x: 20, y: 76, distanceKm: 4.8 },
//   { id: 'l6', title: 'Green glass bottles', category: 'GLASS', mode: 'SALE', qty: 300, avail: 300, unit: 'ITEM', price: 40, fee: 0, status: 'OPEN', location: 'Kamkop, Bafoussam', condition: 'Clean', producer: 'Bar Le Relais', pickupRequired: true, x: 84, y: 82, distanceKm: 5.6 },
// ]

// export const MY_LISTINGS: Listing[] = [
//   { id: 'ml1', title: 'Used cooking oil, 20 L drums', category: 'ORGANIC', mode: 'SALE', qty: 6, avail: 6, unit: 'ITEM', price: 4000, fee: 0, status: 'OPEN', location: 'Tamdja, Bafoussam', condition: 'Clean', producer: 'You', pickupRequired: true, x: 45, y: 50, distanceKm: 0, mine: true },
//   { id: 'ml2', title: 'Plastic crates', category: 'PLASTIC_PET', mode: 'FREE', qty: 30, avail: 30, unit: 'ITEM', price: 0, fee: 0, status: 'PAUSED', location: 'Tamdja, Bafoussam', condition: 'Mixed', producer: 'You', pickupRequired: true, x: 45, y: 50, distanceKm: 0, mine: true },
// ]

// export const WASTE_REQS: WasteReq[] = [
//   { id: 'wr1', listingId: 'ml1', requester: 'EcoLoop Recyclers', qty: 6, message: 'We can collect Thursday morning.', status: 'PENDING' },
//   { id: 'wr2', listingId: 'ml1', requester: 'BioGas Ouest', qty: 3, message: 'Interested in half the volume.', status: 'PENDING' },
// ]
// export const WASTE_TXS: WasteTx[] = [
//   { id: 'wt1', listingId: 'l4', title: 'Aluminium cans', counterparty: 'EcoLoop Recyclers', mode: 'SALE', qty: 0.5, unit: 'TONNE', amount: 225000, status: 'COMPLETED', at: '2 days ago', mine: true },
//   { id: 'wt2', listingId: 'l2', title: 'Cardboard from market stalls', counterparty: 'Papier Vert', mode: 'FREE', qty: 60, unit: 'KILOGRAM', amount: 0, status: 'PENDING_FULFILLMENT', at: 'Yesterday', mine: true },
// ]

// export const ORDERS: WaterOrder[] = [
//   { id: 'o-seed1', ref: 'WO-2041', customer: 'Amina Nkeng', providerId: 'p1', provider: 'Source Claire Distribution', waterType: 'BOREHOLE', qty: 1000, unit: 'LITER', unitPrice: 4, waterTotal: 4000, deliveryFee: 1000, platformFee: 200, total: 5200, status: 'ACCEPTED', paymentStatus: 'NOT_REQUIRED', payment: 'Cash on delivery', location: 'Home · Tamdja', delivery: true, createdAt: 'Last week', confirmed: true, rated: 5, history: [{ to: 'PENDING_PROVIDER_ACCEPTANCE', at: 'Mon 08:10' }, { to: 'ACCEPTED', at: 'Mon 08:22' }] },
//   { id: 'o-seed2', ref: 'WO-2013', customer: 'Amina Nkeng', providerId: 'p3', provider: 'Mama Joséphine Water', waterType: 'TAP', qty: 5, unit: 'JERRYCAN', unitPrice: 150, waterTotal: 750, deliveryFee: 500, platformFee: 40, total: 1290, status: 'REJECTED', paymentStatus: 'NOT_REQUIRED', payment: 'Cash on delivery', location: 'Shop · Marché A', delivery: true, createdAt: '2 weeks ago', history: [{ to: 'PENDING_PROVIDER_ACCEPTANCE', at: 'Tue 14:00' }, { to: 'REJECTED', at: 'Tue 14:30', reason: 'Out of stock' }] },
// ]

// ORDERS.unshift({ id: 'o-seed3', ref: 'WO-2044', customer: 'Paul Tchoua', providerId: 'p1', provider: 'Source Claire Distribution', waterType: 'BOREHOLE', qty: 2000, unit: 'LITER', unitPrice: 4, waterTotal: 8000, deliveryFee: 1000, platformFee: 400, total: 9400, status: 'PENDING_PROVIDER_ACCEPTANCE', paymentStatus: 'PENDING', payment: 'MTN Mobile Money', location: 'Banengo, Bafoussam', delivery: true, createdAt: '10 min ago', history: [{ to: 'PENDING_PROVIDER_ACCEPTANCE', at: '10 min ago' }] })

// export const JOBS: Job[] = [
//   { id: 'j1', type: 'WASTE_PICKUP', from: 'Hôtel Ndensi Palace, Tamdja', to: 'BioGas Ouest, Djeleng', qty: 15, unit: 'BAG', status: 'OFFERED', fee: 4500, km: 6.2, offered: true, code: '4821', txId: 'wt-x' },
//   { id: 'j2', type: 'WASTE_DELIVERY', from: 'Marché B, Bafoussam', to: 'EcoLoop Recyclers, Kamkop', qty: 250, unit: 'KILOGRAM', status: 'OFFERED', fee: 3200, km: 4.1, offered: true, code: '7305' },
//   { id: 'j3', type: 'WATER_DELIVERY', from: 'Mont Bamboutos Fresh Plant', to: 'Banengo, Bafoussam', qty: 24, unit: 'BOTTLE', status: 'OFFERED', fee: 2800, km: 3.3, offered: true, code: '1190' },
// ]

export const NOTIFS = [
  { id: 'n1', title: 'Order accepted', body: 'Source Claire Distribution accepted your order WO-2041.', t: '2h', unread: true },
  { id: 'n2', title: 'New request on your listing', body: 'EcoLoop Recyclers requested 6 items of Used cooking oil.', t: '5h', unread: true },
  { id: 'n3', title: 'Verification pending', body: 'Your WATER_PROVIDER verification is under review.', t: '1d', unread: false },
]

export const ROLE_META: Record<RoleId, { en: string; kind: 'water' | 'waste' | 'logi' | 'org' | 'admin' }> = {
  CUSTOMER: { en: 'Customer', kind: 'water' },
  WATER_PROVIDER: { en: 'Water provider', kind: 'water' },
  ORGANIZATION: { en: 'Organization', kind: 'org' },
  WASTE_PRODUCER: { en: 'Waste producer', kind: 'waste' },
  RECYCLER: { en: 'Recycler', kind: 'waste' },
  PROCESSOR: { en: 'Processor', kind: 'waste' },
  TRANSPORTER: { en: 'Transporter', kind: 'logi' },
  KIOSK_AGENT: { en: 'Kiosk agent', kind: 'logi' },
  ADMIN: { en: 'Platform admin', kind: 'admin' },
  ANALYTICS: { en: 'Institutional analytics', kind: 'admin' },
}

export const PERSONAS: { id: string; en: string; sub: string; roles: RoleId[] }[] = [
  { id: 'single', en: 'Resident', sub: 'One role: CUSTOMER', roles: ['CUSTOMER'] },
  { id: 'multi', en: 'Multi-role operator', sub: 'Several workspaces', roles: ['CUSTOMER', 'WATER_PROVIDER', 'WASTE_PRODUCER', 'RECYCLER', 'TRANSPORTER', 'ORGANIZATION'] },
  { id: 'agent', en: 'Kiosk agent', sub: 'KIOSK_AGENT', roles: ['KIOSK_AGENT'] },
  { id: 'admin', en: 'Platform staff', sub: 'ADMIN + analytics scope', roles: ['ADMIN', 'ANALYTICS'] },
]
