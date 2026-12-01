// import React, { useMemo } from "react";
// import {
//   ScrollView,
//   Text,
//   View,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";

import { Screen } from "@/components/layout/Screen";
import { View } from "react-native";
import { Offering } from "../types/water.types";
import { formatDistance } from "../utils/formatDistance";
import { fmt } from "@/utils/formatAmount";
import { OFFERINGS } from "../data";
import { useTranslation } from "react-i18next";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { priceFor } from "../utils/water.utils";
import { UNIT_EN } from "@/utils/utils";
import { router } from "expo-router";

// import { Icon } from "@/components/ui/Icon";

// import { Screen } from "@/components/layout/Screen";
// import { Button } from "@/components/ui/Button";
// import { OFFERINGS } from "../data";
// import {
//   dist,
//   fmt,
//   priceFor,
//   UNIT_EN,
// } from "../utils/water.utils";
// import type {
//   Offering,
//   WaterRequest,
// } from "../types/water.types";

// type CompareParams = {
//   data?: string;
// };

// export default function WaterCompare() {
//   const router = useRouter();
//   const params = useLocalSearchParams<CompareParams>();

//   const payload = params.data
//     ? JSON.parse(params.data)
//     : { ids: [], request: null };

//   const request = payload.request as WaterRequest;

//   const offerings: Offering[] = useMemo(
//     () =>
//       (payload.ids as string[])
//         .map((id) => OFFERINGS.find((item) => item.id === id))
//         .filter(Boolean) as Offering[],
//     [params.data],
//   );

//   const best = [...offerings].sort(
//     (a, b) =>
//       priceFor(a, request).water -
//       priceFor(b, request).water,
//   )[0];

//   function selectProvider(offering: Offering) {
//     router.push({
//       pathname: "/(app)/(customer)/water/offer",
//       params: {
//         data: JSON.stringify({
//           offering,
//           request,
//         }),
//       },
//     });
//   }

//   const comparisonRows = [
//     {
//       label: "Estimated total",
//       value: (item: Offering) => {
//         const price = priceFor(item, request);
//         return fmt(price.water + price.delivery);
//       },
//     },
//     {
//       label: "Price per unit",
//       value: (item: Offering) =>
//         `${fmt(item.price)} / ${UNIT_EN[item.unit]}`,
//     },
//     {
//       label: "Delivery fee",
//       value: (item: Offering) => fmt(item.deliveryFee),
//     },
//     {
//       label: "Distance",
//       value: (item: Offering) => dist(item.distanceM),
//     },
//     {
//       label: "Estimated time",
//       value: (item: Offering) => `${item.etaMin} min`,
//     },
//     {
//       label: "Rating",
//       value: (item: Offering) =>
//         `${item.rating.toFixed(1)} (${item.reviews})`,
//     },
//     {
//       label: "Quality",
//       value: (item: Offering) =>
//         item.quality === "PASSED"
//           ? "Passed"
//           : item.quality === "EXPIRED"
//             ? "Expired"
//             : "Not tested",
//     },
//     {
//       label: "Verified",
//       value: (item: Offering) =>
//         item.verified ? "Yes" : "No",
//     },
//     {
//       label: "Delivery",
//       value: (item: Offering) =>
//         item.delivery ? "Available" : "Unavailable",
//     },
//     {
//       label: "Pickup",
//       value: (item: Offering) =>
//         item.pickup ? "Available" : "Unavailable",
//     },
//   ];

//   if (!request || offerings.length < 2) {
//     return (
//       <Screen title="Compare offers">
//         <View className="items-center py-12">
//           <Icon name="GitCompareArrows" size={36} color="#5B6B62" />
//           <Text className="mt-3 font-semibold text-ink">
//             Not enough providers to compare
//           </Text>
//           <Text className="mt-1 text-center text-sm text-mute">
//             Select at least two providers from the provider list.
//           </Text>
//         </View>
//       </Screen>
//     );
//   }

//   return (
//     <Screen title="Compare offers">
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//       >
//         <View className="overflow-hidden rounded-2xl border border-line bg-white">
//           {/* Provider headings */}
//           <View className="flex-row border-b border-line">
//             <View className="w-28 justify-center px-3 py-4">
//               <Text className="text-[11px] font-semibold text-mute">
//                 FEATURES
//               </Text>
//             </View>

//             {offerings.map((offering) => (
//               <View
//                 key={offering.id}
//                 className="w-36 items-center justify-center border-l border-line px-3 py-4"
//               >
//                 <View className="h-10 w-10 items-center justify-center rounded-xl bg-aqua-soft">
//                   <Icon name="Droplets" color="#0E6BA8" size={21} />
//                 </View>

//                 <Text className="mt-2 text-center text-xs font-semibold text-ink">
//                   {offering.provider}
//                 </Text>

//                 {offering.id === best?.id && (
//                   <View className="mt-2 rounded-md bg-gold-soft px-2 py-1">
//                     <Text className="text-[9px] font-bold text-warn">
//                       LOWEST PRICE
//                     </Text>
//                   </View>
//                 )}
//               </View>
//             ))}
//           </View>

//           {/* Comparison values */}
//           {comparisonRows.map((row) => (
//             <View
//               key={row.label}
//               className="flex-row border-b border-line"
//             >
//               <View className="w-28 justify-center px-3 py-4">
//                 <Text className="text-xs text-mute">
//                   {row.label}
//                 </Text>
//               </View>

//               {offerings.map((offering) => (
//                 <View
//                   key={offering.id}
//                   className="w-36 items-center justify-center border-l border-line px-3 py-4"
//                 >
//                   <Text className="text-center text-xs font-semibold text-ink">
//                     {row.value(offering)}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           ))}

//           {/* Selection buttons */}
//           <View className="flex-row">
//             <View className="w-28" />

//             {offerings.map((offering) => (
//               <View
//                 key={offering.id}
//                 className="w-36 border-l border-line p-2"
//               >
//                 <Button
//                   tone="water"
//                   small
//                   onPress={() => selectProvider(offering)}
//                 >
//                   Select
//                 </Button>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>
//     </Screen>
//   );
// }

export default function WaterCompare({ params }: any) {
  const { t } = useTranslation();
  const os = params.ids.map(
    (id: string) => OFFERINGS.find((o) => o.id === id)!,
  );
  const rows: [string, (o: Offering) => string][] = [
    [
      t("Estimated total"),
      (o) => {
        const p = priceFor(o, params.req);
        return fmt(p.water + p.delivery);
      },
    ],
    [t("Price per unit"), (o) => `${fmt(o.price)}/${t(UNIT_EN[o.unit])}`],
    [t("Delivery fee"), (o) => fmt(o.deliveryFee)],
    [t("Distance"), (o) => formatDistance(o.distanceM)],
    [t("Estimated time"), (o) => `${o.etaMin} min`],
    [t("Rating"), (o) => `${o.rating} (${o.reviews})`],
    [
      t("Quality"),
      (o) =>
        t(
          o.quality === "PASSED"
            ? "Passed"
            : o.quality === "EXPIRED"
              ? "Expired"
              : "Not tested",
        ),
    ],
    [t("Verified"), (o) => (o.verified ? t("Yes") : t("No"))],
  ];
  const best = [...os].sort(
    (a: Offering, b: Offering) =>
      priceFor(a, params.req).water - priceFor(b, params.req).water,
  )[0];
  return (
    <Screen title={t("Compare offers")} >
      <View className="bg-white rounded-2xl border border-line overflow-x-auto no-scrollbar">
        <View
          className="grid min-w-[340px]"
          style={{ gridTemplateColumns: `96px repeat(${os.length}, 1fr)` }}
        >
          <View />
          {os.map((o: Offering) => (
            <View key={o.id} className="p-2 text-center border-l border-line">
              <Avatar name={o.provider} size={36} />
              <p className="text-xs font-semibold mt-1 leading-4">
                {o.provider}
              </p>
              {o.id === best.id && (
                <span className="text-[10px] font-bold text-warn bg-gold-soft rounded px-1">
                  {t("Lowest price")}
                </span>
              )}
            </View>
          ))}
          {rows.map(([l, f]) => (
            <View key={l}>
              <View className="px-3 py-3 text-xs text-mute border-t border-line">
                {l}
              </View>
              {os.map((o: Offering) => (
                <View
                  key={o.id}
                  className="px-2 py-3 text-[13px] font-medium text-center border-t border-l border-line"
                >
                  {f(o)}
                </View>
              ))}
            </View>
          ))}
          <View className="border-t border-line" />
          {os.map((o: Offering) => (
            <View key={o.id} className="p-2 border-t border-l border-line">
              <Button
                small
                tone="water"
                onPress={() => router.push("water.offer", { req: params.req, o })}
              >
                {t("Select")}
              </Button>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
