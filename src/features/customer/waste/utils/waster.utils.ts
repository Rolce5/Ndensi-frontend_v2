import { fmt } from "@/utils/formatAmount";
import { WASTE_CATEGORIES } from "../data";
import { Listing } from "../types";
import { UNIT_EN } from "@/utils/utils";

export const catName = (c: string) => WASTE_CATEGORIES.find((x) => x.code === c)?.en ?? c
export const catIcon = (c: string) => WASTE_CATEGORIES.find((x) => x.code === c)?.icon ?? 'Package'
export const CONDITIONS = ['Clean', 'Mixed', 'Damaged', 'Crushed', 'Fresh']
export const priceLabel = (l: Listing, t: (s: string) => string) => (l.mode === 'SALE' ? `${fmt(l.price)} / ${t(UNIT_EN[l.unit])}` : l.mode === 'FREE' ? t('Free') : `${t('Collection fee')} ${fmt(l.fee)}`)


