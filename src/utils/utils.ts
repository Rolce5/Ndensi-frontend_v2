import { SAVED_LOCS, WATER_TYPES } from "@/constants/data"
import { LocSel } from "@/types"

export const LITERS: Record<string, number> = { LITER: 1, JERRYCAN: 20, CUBIC_METER: 1000, BOTTLE: 1.5 }
export const convertQty = (q: number, from: string, to: string) => (from === 'BOTTLE' || to === 'BOTTLE' ? (from === to ? q : NaN) : (q * LITERS[from]) / LITERS[to])
export const UNIT_EN: Record<string, string> = { LITER: 'liters', CUBIC_METER: 'm³', BOTTLE: 'bottles', JERRYCAN: 'jerrycans', KILOGRAM: 'kg', TONNE: 'tonnes', ITEM: 'items', BAG: 'bags' }
export const WT_EN = (id: string) => WATER_TYPES.find((w) => w.id === id)?.en ?? id
export const WATER_ICON: Record<string, string> = { TAP: 'Droplet', BOREHOLE: 'ArrowDownToLine', SPRING: 'Mountain', MINERAL: 'GlassWater', BOTTLED: 'Milk', OTHER: 'Ellipsis' }
export const num = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ')

export const SAVED_SEL: (LocSel & { id: string })[] = SAVED_LOCS.map((l, i) => ({ id: l.id, label: l.label, locality: l.locality, landmark: l.landmark, lat: l.lat, lng: l.lng, x: [40, 62, 22][i], y: [48, 30, 74][i] }))


