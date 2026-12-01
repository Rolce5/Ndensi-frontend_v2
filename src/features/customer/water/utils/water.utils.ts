// import type {
//   Offering,
//   WaterPrice,
//   WaterRequest,
//   WaterType,
//   WaterUnit,
// } from "../types/water.types";

import { convertQty } from "@/utils/utils";
import { Offering } from "../types/water.types";

// export const UNIT_EN: Record<WaterUnit, string> = {
//   LITRE: "litres",
//   JERRICAN: "jerricans",
//   DRUM: "drums",
//   TANK: "tanks",
// };

// export const WATER_TYPE_LABELS: Record<WaterType, string> = {
//   TAP: "Tap water",
//   BOREHOLE: "Borehole water",
//   SPRING: "Spring water",
//   MINERAL: "Mineral water",
//   OTHER: "Other water",
// };

// export function WT_EN(type: WaterType) {
//   return WATER_TYPE_LABELS[type] ?? "Water";
// }

// export function num(value: number) {
//   return new Intl.NumberFormat("en-CM").format(value);
// }

// export function fmt(value: number) {
//   return `${new Intl.NumberFormat("en-CM", {
//     maximumFractionDigits: 0,
//   }).format(value)} FCFA`;
// }

// export function dist(metres: number) {
//   if (metres < 1000) return `${Math.round(metres)} m`;

//   return `${(metres / 1000).toFixed(1)} km`;
// }

// /**
//  * The original prototype compares the requested unit with
//  * the provider's selling unit. No automatic conversion is
//  * performed between different units.
//  */
// export function priceFor(
//   offering: Offering,
//   request: WaterRequest,
// ): WaterPrice {
//   const sameUnit = offering.unit === request.unit;

//   const quantity = Math.max(0, Number(request.qty) || 0);

//   const water = sameUnit
//     ? quantity * offering.price
//     : 0;

//   const delivery =
//     request.delivery && offering.delivery
//       ? offering.deliveryFee
//       : 0;

//   const enoughStock = quantity <= offering.available;

//   const withinLimits =
//     quantity >= offering.min &&
//     quantity <= offering.max;

//   const fulfilmentAvailable = request.delivery
//     ? offering.delivery
//     : offering.pickup;

//   const ok = sameUnit && fulfilmentAvailable;

//   return {
//     qty: quantity,
//     water,
//     delivery,
//     ok,
//     within: ok && enoughStock && withinLimits,
//   };
// }

// export function getEstimatedTotal(
//   offering: Offering,
//   request: WaterRequest,
// ) {
//   const price = priceFor(offering, request);

//   return price.water + price.delivery;
// }

// export function getPlatformFee(waterAmount: number) {
//   return Math.round(waterAmount * 0.05);
// }

// export function getOrderTotal(
//   offering: Offering,
//   request: WaterRequest,
// ) {
//   const price = priceFor(offering, request);

//   return (
//     price.water +
//     price.delivery +
//     getPlatformFee(price.water)
//   );
// }

// export function getQualityLabel(
//   quality: Offering["quality"],
// ) {
//   switch (quality) {
//     case "PASSED":
//       return "Quality passed";
//     case "EXPIRED":
//       return "Quality test expired";
//     default:
//       return "Quality not tested";
//   }
// }

// export function getQualityColor(
//   quality: Offering["quality"],
// ) {
//   switch (quality) {
//     case "PASSED":
//       return "#1B7A43";
//     case "EXPIRED":
//       return "#A96A05";
//     default:
//       return "#5B6B62";
//   }
// }


export function priceFor(o: Offering, req: any) {
  const q = convertQty(req.qty, req.unit, o.unit);
  const ok = !isNaN(q);
  const qty = ok ? Math.max(1, Math.ceil(q)) : 0;
  return {
    qty,
    ok,
    water: o.price * qty,
    delivery: req.delivery ? o.deliveryFee : 0,
    within: ok && qty >= o.min && qty <= o.max && qty <= o.available,
  };
}
