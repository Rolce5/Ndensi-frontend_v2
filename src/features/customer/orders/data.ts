import { Job } from "./types";

export const JOBS: Job[] = [
  { id: 'j1', type: 'WASTE_PICKUP', from: 'Hôtel Ndensi Palace, Tamdja', to: 'BioGas Ouest, Djeleng', qty: 15, unit: 'BAG', status: 'OFFERED', fee: 4500, km: 6.2, offered: true, code: '4821', txId: 'wt-x' },
  { id: 'j2', type: 'WASTE_DELIVERY', from: 'Marché B, Bafoussam', to: 'EcoLoop Recyclers, Kamkop', qty: 250, unit: 'KILOGRAM', status: 'OFFERED', fee: 3200, km: 4.1, offered: true, code: '7305' },
  { id: 'j3', type: 'WATER_DELIVERY', from: 'Mont Bamboutos Fresh Plant', to: 'Banengo, Bafoussam', qty: 24, unit: 'BOTTLE', status: 'OFFERED', fee: 2800, km: 3.3, offered: true, code: '1190' },
]