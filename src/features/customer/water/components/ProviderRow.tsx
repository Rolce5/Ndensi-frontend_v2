// import type { ReactNode } from "react";
// import { Pressable, Text, View } from "react-native";
// import { BadgeCheck, MapPin, Star } from "lucide-react-native";
// import { useTranslation } from "react-i18next";

import { Avatar } from "@/components/ui/Avatar";
import { Verified } from "@/components/ui/Verified";
import { fmt } from "@/utils/formatAmount";
import { UNIT_EN, WT_EN } from "@/utils/utils";
import { useTranslation } from "react-i18next";
import { View, Text, Pressable } from "react-native";
import { Offering } from "../types/water.types";
import { Star } from "lucide-react-native";
import { formatDistance } from "../utils/formatDistance";

// import type { Offering } from "../types/water.types";
// import { num, UNIT_EN, WT_EN } from "@/utils/utils";

// interface ProviderRowProps {
//   offering: Offering;
//   onPress?: () => void;
//   right?: ReactNode;
//   estimatedPrice?: number;
// }

// /**
//  * Format a distance in metres into a readable distance.
//  */
// const formatDistance = (distanceM: number) => {
//   if (distanceM < 1000) {
//     return `${Math.round(distanceM)} m`;
//   }

//   return `${(distanceM / 1000).toFixed(1)} km`;
// };

// /**
//  * Format a price using the platform's default currency.
//  */
// const formatPrice = (price: number) =>
//   `${num(price)} FCFA`;

// /**
//  * Generate provider initials for the avatar.
//  */
// const getInitials = (name: string) =>
//   name
//     .trim()
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((part) => part[0]?.toUpperCase() ?? "")
//     .join("");

// export function ProviderRow({
//   offering,
//   onPress,
//   right,
//   estimatedPrice,
// }: ProviderRowProps) {
//   const { t } = useTranslation();

//   const hasEstimatedPrice = estimatedPrice != null;

//   const price = hasEstimatedPrice
//     ? estimatedPrice
//     : offering.price;

//   const unit = UNIT_EN[offering.unit] ?? offering.unit;

//   return (
//     <Pressable
//       onPress={onPress}
//       disabled={!onPress}
//       className="w-full flex-row items-start gap-3 px-4 py-3 active:bg-paper"
//     >
//       {/* Provider avatar */}
//       <View className="h-11 w-11 items-center justify-center rounded-full bg-blue-50">
//         <Text className="text-sm font-bold text-water">
//           {getInitials(offering.provider)}
//         </Text>
//       </View>

//       {/* Provider information */}
//       <View className="min-w-0 flex-1">
//         {/* Provider name */}
//         <Text
//           numberOfLines={1}
//           className="text-[15px] font-semibold leading-5 text-charcoal"
//         >
//           {offering.provider}
//         </Text>

//         {/* Verification and rating */}
//         <View className="mt-1 flex-row items-center gap-2">
//           {offering.verified && (
//             <View className="flex-row items-center gap-1">
//               <BadgeCheck
//                 size={13}
//                 color="#1B5E20"
//               />

//               <Text className="text-xs font-medium text-forest">
//                 {t("Verified")}
//               </Text>
//             </View>
//           )}

//           <View className="flex-row items-center gap-1">
//             <Star
//               size={12}
//               color="#F9A825"
//               fill="#F9A825"
//             />

//             <Text className="text-xs text-mute">
//               {offering.rating} ({offering.reviews})
//             </Text>
//           </View>
//         </View>

//         {/* Water type, distance and delivery time */}
//         <View className="mt-1 flex-row flex-wrap items-center gap-1">
//           <Text
//             numberOfLines={1}
//             className="text-[13px] text-mute"
//           >
//             {t(WT_EN(offering.waterType))}
//           </Text>

//           <Text className="text-[13px] text-mute">·</Text>

//           <MapPin size={12} color="#64748B" />

//           <Text className="text-[13px] text-mute">
//             {formatDistance(offering.distanceM)}
//           </Text>

//           <Text className="text-[13px] text-mute">·</Text>

//           <Text className="text-[13px] text-mute">
//             ~{offering.etaMin} {t("min")}
//           </Text>
//         </View>
//       </View>

//       {/* Price and optional trailing content */}
//       <View className="shrink-0 items-end">
//         <Text className="font-head text-sm font-semibold text-charcoal">
//           {formatPrice(price)}
//         </Text>

//         <Text className="mt-0.5 text-xs text-mute">
//           {hasEstimatedPrice
//             ? t("estimated")
//             : `/ ${t(unit).replace(/s$/, "")}`}
//         </Text>

//         {right}
//       </View>
//     </Pressable>
//   );
// }

// export default ProviderRow;

export function ProviderRow({
  o,
  onPress,
  right,
  est,
}: {
  o: Offering;
  onPress?: () => void;
  right?: React.ReactNode;
  est?: number;
}) {
  const { t } = useTranslation();
  return (
    <Pressable
      onPress={onPress}
      className="w-full flex items-start gap-3 px-4 py-3 text-left active:bg-paper"
    >
      <Avatar name={o.provider} tone="water" size={44} />
      <View className="flex-1 min-w-0">
        <View className="flex items-center gap-2">
          <Text className="font-semibold text-[15px] leading-5">
            {o.provider}
          </Text>
        </View>
        <View className="flex items-center gap-2 mt-0.5">
          <Verified ok={o.verified} />
          <View className="text-xs text-mute flex items-center gap-1">
            <Star size={12} className="fill-gold text-gold" />
            {o.rating} ({o.reviews})
          </View>
        </View>
        <Text className="block text-[13px] text-mute mt-0.5">
          {t(WT_EN(o.waterType))} · {formatDistance(o.distanceM)} · ~{o.etaMin}{" "}
          min
        </Text>
      </View>
      <View className="text-right shrink-0">
        <Text className="block font-head font-semibold">
          {est != null ? fmt(est) : fmt(o.price)}
        </Text>
        <Text className="block text-xs text-mute">
          {est != null
            ? t("estimated")
            : `/ ${t(UNIT_EN[o.unit]).replace(/s$/, "")}`}
        </Text>
        {right}
      </View>
    </Pressable>
  );
}
