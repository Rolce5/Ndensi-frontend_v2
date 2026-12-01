// import React from "react";
// import {
//   Pressable,
//   Text,
//   View,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";

import { Text, View } from "react-native";
import ProviderRowCard from "../components/ProviderRowCard";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";
import { Screen } from "@/components/layout/Screen";
import { Row } from "@/components/ui/Row";
import { List } from "@/components/ui/List";
import { TextBtn } from "@/components/ui/TextBtn";
import { num, UNIT_EN, WT_EN } from "@/utils/utils";
import { fmt } from "@/utils/formatAmount";
import { useTranslation } from "react-i18next";
import { priceFor } from "../utils/water.utils";
import { Offering } from "../types/water.types";
import { router } from "expo-router";
import Lines from "@/components/ui/Lines";

// import { Screen } from "@/components/layout/Screen";
// import { Button } from "@/components/ui/Button";

// import { Icon } from "@/components/ui/Icon";
// import { Alert } from "@/components/ui/Alert";

// import ProviderRowCard from "../components/ProviderRowCard";
// import { fmt, getPlatformFee, priceFor, UNIT_EN, WT_EN } from "../utils/water.utils";
// import type {
//   Offering,
//   WaterRequest,
// } from "../types/water.types";

// type Params = {
//   data?: string;
// };

// export default function WaterOffer() {
//   const router = useRouter();
//   const params = useLocalSearchParams<Params>();

//   const payload = params.data
//     ? JSON.parse(params.data)
//     : {};

//   const offering = payload.offering as Offering;
//   const request = payload.request as WaterRequest;

//   if (!offering || !request) {
//     return (
//       <Screen title="Offer details">
//         <Text className="text-sm text-mute">
//           Offer information could not be loaded.
//         </Text>
//       </Screen>
//     );
//   }

//   const price = priceFor(offering, request);
//   const platformFee = getPlatformFee(price.water);

//   const total =
//     price.water +
//     price.delivery +
//     platformFee;

//   function openProfile() {
//     router.push({
//       pathname: "/(app)/(customer)/water/providers",
//       params: {
//         data: JSON.stringify({
//           offering,
//           request,
//         }),
//       },
//     });
//   }

//   function continueToReview() {
//     router.push({
//       pathname: "/(app)/(customer)/water/review",
//       params: {
//         data: JSON.stringify({
//           offering,
//           request,
//         }),
//       },
//     });
//   }

//   return (
//     <Screen
//       title="Offer details"
//       footer={
//         <Button
//           tone="water"
//           disabled={!price.within}
//           onPress={continueToReview}
//         >
//           Select this provider
//         </Button>
//       }
//     >
//       <ProviderRowCard
//         offering={offering}
//         estimatedTotal={
//           price.ok
//             ? price.water + price.delivery
//             : undefined
//         }
//       />

//       {!price.within && (
//         <View className="mb-4">
//           <Alert
//             kind="error"
//             title="This offer is unavailable for your request"
//           >
//             {!price.ok
//               ? "This provider does not support the requested unit or fulfilment method."
//               : price.qty > offering.available
//                 ? "The provider does not have enough stock for this quantity."
//                 : `Your requested quantity is outside the provider's limits (${offering.min}–${offering.max} ${UNIT_EN[offering.unit]}).`}
//           </Alert>
//         </View>
//       )}

//       {/* Offer details */}
//       <View className="mb-5">
//         <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//           Offer
//         </Text>

//         <View className="overflow-hidden rounded-2xl border border-line bg-white">
//           <View className="flex-row items-center gap-3 p-4">
//             <Icon name="Droplets" color="#0E6BA8" />
//             <View className="flex-1">
//               <Text className="text-sm font-semibold text-ink">
//                 Water type
//               </Text>
//               <Text className="mt-1 text-xs text-mute">
//                 {WT_EN(offering.waterType)} · {offering.sourceName}
//               </Text>
//             </View>
//           </View>

//           <View className="mx-4 h-px bg-line" />

//           <View className="flex-row items-center gap-3 p-4">
//             <Icon name="Package" color="#0E6BA8" />
//             <View className="flex-1">
//               <Text className="text-sm font-semibold text-ink">
//                 Available stock
//               </Text>
//               <Text className="mt-1 text-xs text-mute">
//                 {offering.available} {UNIT_EN[offering.unit]}
//               </Text>
//             </View>
//           </View>

//           <View className="mx-4 h-px bg-line" />

//           <View className="flex-row items-center gap-3 p-4">
//             <Icon name="SlidersHorizontal" color="#0E6BA8" />
//             <View className="flex-1">
//               <Text className="text-sm font-semibold text-ink">
//                 Order limits
//               </Text>
//               <Text className="mt-1 text-xs text-mute">
//                 Minimum {offering.min} · Maximum {offering.max}{" "}
//                 {UNIT_EN[offering.unit]}
//               </Text>
//             </View>
//           </View>

//           <View className="mx-4 h-px bg-line" />

//           <View className="flex-row items-center gap-3 p-4">
//             <Icon
//               name="ShieldCheck"
//               color={
//                 offering.quality === "PASSED"
//                   ? "#1F7A4D"
//                   : "#A96A05"
//               }
//             />
//             <View className="flex-1">
//               <Text className="text-sm font-semibold text-ink">
//                 Water quality
//               </Text>
//               <Text className="mt-1 text-xs text-mute">
//                 {offering.quality === "PASSED"
//                   ? "Quality test passed"
//                   : offering.quality === "EXPIRED"
//                     ? "Quality test expired"
//                     : "Not tested"}
//               </Text>
//             </View>
//           </View>
//         </View>
//       </View>

//       {/* Price breakdown */}
//       <View className="mb-5">
//         <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//           Price breakdown
//         </Text>

//         <View className="rounded-2xl border border-line bg-white p-4">
//           <PriceLine
//             label={`Water (${price.qty} × ${fmt(offering.price)})`}
//             value={fmt(price.water)}
//           />

//           <PriceLine
//             label="Delivery fee"
//             value={
//               request.delivery
//                 ? fmt(price.delivery)
//                 : "Pickup, free"
//             }
//           />

//           <PriceLine
//             label="Ndensi platform fee"
//             value={fmt(platformFee)}
//           />

//           <View className="my-3 h-px bg-line" />

//           <PriceLine
//             label="Total"
//             value={fmt(total)}
//             strong
//           />

//           <Text className="mt-3 text-xs leading-5 text-mute">
//             This is an estimate. The final amount is confirmed when
//             the provider accepts your order.
//           </Text>
//         </View>
//       </View>

//       <Pressable
//         onPress={openProfile}
//         className="flex-row items-center justify-center gap-2 rounded-xl border border-aqua/20 bg-aqua-soft py-3"
//       >
//         <Icon name="UserRound" size={17} color="#084468" />
//         <Text className="text-sm font-semibold text-aqua-deep">
//           View provider profile
//         </Text>
//         <Icon name="ChevronRight" size={16} color="#084468" />
//       </Pressable>
//     </Screen>
//   );
// }

// function PriceLine({
//   label,
//   value,
//   strong = false,
// }: {
//   label: string;
//   value: string;
//   strong?: boolean;
// }) {
//   return (
//     <View className="flex-row items-center justify-between gap-3 py-2">
//       <Text
//         className={`flex-1 text-sm ${
//           strong
//             ? "font-bold text-ink"
//             : "text-mute"
//         }`}
//       >
//         {label}
//       </Text>

//       <Text
//         className={`text-sm ${
//           strong
//             ? "font-heading font-bold text-ink"
//             : "font-semibold text-ink"
//         }`}
//       >
//         {value}
//       </Text>
//     </View>
//   );
// }

export default function WaterOffer({ params }: any) {
  const { t } = useTranslation();
  const { o, req } = params as { o: Offering; req: any };
  const p = priceFor(o, req);
  const fee = Math.round(p.water * 0.05);
  const total = p.water + p.delivery + fee;
  const blocked = !p.within;
  return (
    <Screen
      title={t("Offer details")}
      footer={
        <Button
          tone="water"
          disabled={blocked}
          onPress={() => router.push("water.review", { req, o })}
        >
          {t("Select this provider")}
        </Button>
      }
    >
      <ProviderRowCard o={o} />
      {blocked && (
        <View className="mb-4">
          <Alert
            kind="error"
            title={t("This offer is unavailable for your request")}
          >
            {!p.ok
              ? t(
                  "This provider sells in a different unit that cannot be converted.",
                )
              : t("Quantity is outside the provider limits or stock.")}{" "}
            ({o.min}–{o.max} {t(UNIT_EN[o.unit])})
          </Alert>
        </View>
      )}
      <Section title={t("Offer")} className="mt-2">
        <List>
          <Row
            icon="Droplets"
            tone="water"
            title={t(WT_EN(o.waterType))}
            sub={o.sourceName}
            chevron={false}
          />
          <Row
            icon="Scale"
            title={t("Available")}
            sub={`${num(o.available)} ${t(UNIT_EN[o.unit])} · min ${o.min} · max ${o.max}`}
            chevron={false}
          />
          <Row
            icon="ShieldCheck"
            title={t("Quality")}
            sub={t(
              o.quality === "PASSED"
                ? "Passed"
                : o.quality === "EXPIRED"
                  ? "Expired"
                  : "Not tested",
            )}
            chevron={false}
          />
        </List>
      </Section>
      <Section title={t("Price breakdown")}>
        <View className="bg-white rounded-2xl border border-line p-4">
          <Lines
            rows={[
              [`${t("Water")} (${p.qty} × ${fmt(o.price)})`, fmt(p.water)],
              [
                t("Delivery fee"),
                req.delivery ? fmt(p.delivery) : t("Pickup, free"),
              ],
              [t("NDENSI platform fee"), fmt(fee)],
            ]}
            total={fmt(total)}
            totalLabel={t("Total")}
          />
          <Text className="text-xs text-mute mt-3">
            {t("Estimate. Final amounts are confirmed in the order.")}
          </Text>
        </View>
      </Section>
      <TextBtn tone="water" onPress={() => router.push("/(app)/(customer)/water/providers", { o, req })}>
        {t("View provider profile")}
      </TextBtn>
    </Screen>
  );
}
