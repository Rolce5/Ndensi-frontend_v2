import { Listing, WasteReq } from "./types";

export const LISTINGS: Listing[] = [
  { id: 'l1', title: 'Clean PET bottles, sorted', category: 'PLASTIC_PET', mode: 'SALE', qty: 250, avail: 250, unit: 'KILOGRAM', price: 120, fee: 0, status: 'OPEN', location: 'Marché B, Bafoussam', condition: 'Clean', producer: 'Restaurant Le Palmier', pickupRequired: true, x: 30, y: 40, distanceKm: 1.2 },
  { id: 'l2', title: 'Cardboard from market stalls', category: 'PAPER', mode: 'FREE', qty: 80, avail: 80, unit: 'KILOGRAM', price: 0, fee: 0, status: 'OPEN', location: 'Marché A, Bafoussam', condition: 'Mixed', producer: 'Marché A Traders', pickupRequired: true, x: 62, y: 30, distanceKm: 2.1 },
  { id: 'l3', title: 'Vegetable and fruit peels', category: 'ORGANIC', mode: 'COLLECTION_SERVICE', qty: 15, avail: 15, unit: 'BAG', price: 0, fee: 2500, status: 'OPEN', location: 'Tamdja, Bafoussam', condition: 'Fresh', producer: 'Hôtel Ndensi Palace', pickupRequired: true, x: 45, y: 62, distanceKm: 0.8 },
  { id: 'l4', title: 'Aluminium cans', category: 'METAL', mode: 'SALE', qty: 1.2, avail: 0.7, unit: 'TONNE', price: 450000, fee: 0, status: 'PARTIALLY_FULFILLED', location: 'Djeleng, Bafoussam', condition: 'Crushed', producer: 'Bar Le Relais', pickupRequired: true, x: 78, y: 58, distanceKm: 3.4 },
  { id: 'l5', title: 'Broken phones and chargers', category: 'E_WASTE', qty: 40, avail: 40, unit: 'ITEM', mode: 'FREE', price: 0, fee: 0, status: 'OPEN', location: 'Banengo, Bafoussam', condition: 'Damaged', producer: 'Atelier Tech Banengo', pickupRequired: false, x: 20, y: 76, distanceKm: 4.8 },
  { id: 'l6', title: 'Green glass bottles', category: 'GLASS', mode: 'SALE', qty: 300, avail: 300, unit: 'ITEM', price: 40, fee: 0, status: 'OPEN', location: 'Kamkop, Bafoussam', condition: 'Clean', producer: 'Bar Le Relais', pickupRequired: true, x: 84, y: 82, distanceKm: 5.6 },
]



export const WASTE_CATEGORIES = [
  { code: 'PLASTIC_PET', en: 'PET plastic', icon: 'Package' },
  { code: 'METAL', en: 'Scrap metal', icon: 'Wrench' },
  { code: 'PAPER', en: 'Paper and cardboard', icon: 'FileText' },
  { code: 'GLASS', en: 'Glass', icon: 'Wine' },
  { code: 'ORGANIC', en: 'Organic waste', icon: 'Leaf' },
  { code: 'E_WASTE', en: 'Electronic waste', icon: 'Cpu' },
]


export const WASTE_REQS: WasteReq[] = [
  { id: 'wr1', listingId: 'ml1', requester: 'EcoLoop Recyclers', qty: 6, message: 'We can collect Thursday morning.', status: 'PENDING' },
  { id: 'wr2', listingId: 'ml1', requester: 'BioGas Ouest', qty: 3, message: 'Interested in half the volume.', status: 'PENDING' },
]