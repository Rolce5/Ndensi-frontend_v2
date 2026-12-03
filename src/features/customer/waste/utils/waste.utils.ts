import { fmt } from "@/utils/formatAmount";
import { WASTE_CATEGORIES } from "../data";
import type { components } from "@/generated/schema";
import { UNIT_EN } from "@/utils/utils";

type WasteListingResponse = components["schemas"]["WasteListingResponse"];

export const catName = (c: string) => WASTE_CATEGORIES.find((x) => x.code === c)?.en ?? c
export const catIcon = (c: string) => WASTE_CATEGORIES.find((x) => x.code === c)?.icon ?? 'Package'
export const CONDITIONS = ['Clean', 'Mixed', 'Damaged', 'Crushed', 'Fresh']
export const priceLabel = (listing: WasteListingResponse, t: (s: string) => string) => {
  switch (listing.transactionMode) {
    case "SALE": {
      const price = listing.pricing?.unitPrice;
      if (price == null) return "—";

      const unit = listing.quantity?.unit;
      return unit
        ? `${fmt(price)} / ${t(UNIT_EN[unit] ?? unit)}`
        : fmt(price);
    }
    case "FREE":
      return t("Free");
    case "COLLECTION_SERVICE": {
      const fee = listing.pricing?.collectionFee;
      return fee == null ? "—" : `${t("Collection fee")} ${fmt(fee)}`;
    }
    default:
      return "—";
  }
}

