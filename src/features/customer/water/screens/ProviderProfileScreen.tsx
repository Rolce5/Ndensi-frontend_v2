// import React, { useState } from "react";
// import {
//   Pressable,
//   Text,
//   View,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";

// import { Icon } from "@/components/ui/Icon";

// import { fmt, WT_EN } from "../utils/water.utils";
// import type {
//   Offering,
//   WaterRequest,
// } from "../types/water.types";
// import { Screen } from "@/components/layout/Screen";
// import { Button } from "@/components/ui/Button";
// import { WATER_REVIEWS } from "../data";

// type Params = {
//   data?: string;
// };

// export default function ProviderProfile() {
//   const router = useRouter();
//   const params = useLocalSearchParams<Params>();

//   const payload = params.data
//     ? JSON.parse(params.data)
//     : {};

//   const offering = payload.offering as Offering;
//   const request = payload.request as WaterRequest | undefined;

//   const [tab, setTab] = useState<"about" | "reviews">("about");

//   if (!offering) {
//     return (
//       <Screen title="Provider">
//         <Text className="text-sm text-mute">
//           Provider information could not be found.
//         </Text>
//       </Screen>
//     );
//   }

//   function viewOffer() {
//     const fallbackRequest: WaterRequest = {
//       type: offering.waterType,
//       qty: offering.min,
//       unit: offering.unit,
//       delivery: offering.delivery,
//     };

//     router.push({
//       pathname: "/(app)/(customer)/water/offer",
//       params: {
//         data: JSON.stringify({
//           offering,
//           request: request ?? fallbackRequest,
//         }),
//       },
//     });
//   }

//   return (
//     <Screen
//       title="Provider"
//       footer={
//         <Button tone="water" onPress={viewOffer}>
//           View offer
//         </Button>
//       }
//     >
//       {/* Provider identity */}
//       <View className="flex-row items-center gap-3">
//         <View className="h-16 w-16 items-center justify-center rounded-2xl bg-aqua-soft">
//           <Icon name="Droplets" size={30} color="#0E6BA8" />
//         </View>

//         <View className="min-w-0 flex-1">
//           <Text className="font-heading text-lg font-bold text-ink">
//             {offering.provider}
//           </Text>

//           <View className="mt-1 flex-row items-center gap-1">
//             <Icon
//               name={offering.verified ? "BadgeCheck" : "CircleHelp"}
//               size={15}
//               color={offering.verified ? "#1F7A4D" : "#5B6B62"}
//             />

//             <Text className="text-xs text-mute">
//               {offering.verified
//                 ? "Verified provider"
//                 : "Not yet verified"}
//             </Text>
//           </View>

//           <View className="mt-1 flex-row items-center gap-1">
//             <Icon name="Star" size={13} color="#D9A21B" />

//             <Text className="text-xs font-semibold text-ink">
//               {offering.rating.toFixed(1)}
//             </Text>

//             <Text className="text-xs text-mute">
//               · {offering.reviews} reviews
//             </Text>
//           </View>
//         </View>
//       </View>

//       {/* Tabs */}
//       <View className="mt-5 flex-row rounded-xl bg-aqua-soft p-1">
//         <Pressable
//           onPress={() => setTab("about")}
//           className={`flex-1 items-center rounded-lg py-2.5 ${
//             tab === "about" ? "bg-white" : ""
//           }`}
//         >
//           <Text
//             className={`text-sm font-semibold ${
//               tab === "about" ? "text-aqua-deep" : "text-mute"
//             }`}
//           >
//             About
//           </Text>
//         </Pressable>

//         <Pressable
//           onPress={() => setTab("reviews")}
//           className={`flex-1 items-center rounded-lg py-2.5 ${
//             tab === "reviews" ? "bg-white" : ""
//           }`}
//         >
//           <Text
//             className={`text-sm font-semibold ${
//               tab === "reviews" ? "text-aqua-deep" : "text-mute"
//             }`}
//           >
//             Reviews
//           </Text>
//         </Pressable>
//       </View>

//       {tab === "about" ? (
//         <View className="mt-5 gap-5">
//           {/* Water source */}
//           <View>
//             <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//               Water source
//             </Text>

//             <View className="rounded-2xl border border-line bg-white p-4">
//               <View className="flex-row items-center gap-3">
//                 <View className="h-10 w-10 items-center justify-center rounded-xl bg-aqua-soft">
//                   <Icon name="Droplets" color="#0E6BA8" />
//                 </View>

//                 <View className="flex-1">
//                   <Text className="font-semibold text-ink">
//                     {offering.sourceName}
//                   </Text>
//                   <Text className="mt-1 text-xs text-mute">
//                     {WT_EN(offering.waterType)}
//                   </Text>
//                 </View>

//                 <View
//                   className={`rounded-full px-2.5 py-1 ${
//                     offering.quality === "PASSED"
//                       ? "bg-leaf-soft"
//                       : offering.quality === "EXPIRED"
//                         ? "bg-warn-soft"
//                         : "bg-paper"
//                   }`}
//                 >
//                   <Text
//                     className={`text-[10px] font-semibold ${
//                       offering.quality === "PASSED"
//                         ? "text-leaf"
//                         : offering.quality === "EXPIRED"
//                           ? "text-warn"
//                           : "text-mute"
//                     }`}
//                   >
//                     {offering.quality === "PASSED"
//                       ? "Passed"
//                       : offering.quality === "EXPIRED"
//                         ? "Expired"
//                         : "Not tested"}
//                   </Text>
//                 </View>
//               </View>
//             </View>

//             {offering.quality === "EXPIRED" && (
//               <View className="mt-3 rounded-xl border border-warn/20 bg-warn-soft p-3">
//                 <Text className="text-xs leading-5 text-warn">
//                   The provider's last laboratory test has expired.
//                   Consider this when selecting water for drinking.
//                 </Text>
//               </View>
//             )}
//           </View>

//           {/* Service area */}
//           <View>
//             <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//               Service area
//             </Text>

//             <View className="h-44 items-center justify-center overflow-hidden rounded-2xl border border-line bg-aqua-soft">
//               <Icon name="MapPinned" size={32} color="#0E6BA8" />
//               <Text className="mt-2 font-semibold text-ink">
//                 Provider service area
//               </Text>
//               <Text className="mt-1 text-xs text-mute">
//                 Connect your MapView coverage component here.
//               </Text>
//             </View>

//             <Text className="mt-2 text-xs text-mute">
//               Coverage radius · 5 km
//             </Text>
//           </View>

//           {/* Fulfilment */}
//           <View>
//             <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//               Fulfilment
//             </Text>

//             <View className="gap-3 rounded-2xl border border-line bg-white p-4">
//               <View className="flex-row items-center gap-3">
//                 <Icon name="Truck" color="#0E6BA8" />
//                 <View className="flex-1">
//                   <Text className="text-sm font-semibold text-ink">
//                     Delivery
//                   </Text>
//                   <Text className="mt-1 text-xs text-mute">
//                     {offering.delivery
//                       ? `Available · From ${fmt(offering.deliveryFee)}`
//                       : "Not available"}
//                   </Text>
//                 </View>
//                 <Icon
//                   name={offering.delivery ? "CheckCircle2" : "XCircle"}
//                   color={offering.delivery ? "#1F7A4D" : "#B83227"}
//                 />
//               </View>

//               <View className="h-px bg-line" />

//               <View className="flex-row items-center gap-3">
//                 <Icon name="Store" color="#0E6BA8" />
//                 <View className="flex-1">
//                   <Text className="text-sm font-semibold text-ink">
//                     Pickup
//                   </Text>
//                   <Text className="mt-1 text-xs text-mute">
//                     {offering.pickup ? "Available" : "Not available"}
//                   </Text>
//                 </View>
//                 <Icon
//                   name={offering.pickup ? "CheckCircle2" : "XCircle"}
//                   color={offering.pickup ? "#1F7A4D" : "#B83227"}
//                 />
//               </View>
//             </View>
//           </View>
//         </View>
//       ) : (
//         <View className="mt-5 gap-3">
//           {WATER_REVIEWS.map((review) => (
//             <View
//               key={review.id}
//               className="rounded-2xl border border-line bg-white p-4"
//             >
//               <View className="flex-row items-center justify-between">
//                 <Text className="text-sm font-semibold text-ink">
//                   {review.name}
//                 </Text>

//                 <View className="flex-row items-center gap-1">
//                   <Icon name="Star" size={13} color="#D9A21B" />
//                   <Text className="text-xs font-semibold text-ink">
//                     {review.rating}.0
//                   </Text>
//                 </View>
//               </View>

//               <Text className="mt-2 text-sm leading-5 text-mute">
//                 {review.comment}
//               </Text>
//             </View>
//           ))}

//           <Text className="text-center text-[11px] text-mute">
//             Sample reviews for prototype display.
//           </Text>
//         </View>
//       )}
//     </Screen>
//   );
// }

import { useTranslation } from "react-i18next";
import { Offering } from "../types/water.types";
import { useState } from "react";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Verified } from "@/components/ui/Verified";
import { Text } from "react-native";
import { Stars } from "@/components/ui/Stars";
import Tabs from "@/components/ui/Tabs";
import { Section } from "@/components/layout/Section";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { WT_EN } from "@/utils/utils";
import { Status } from "@/components/ui/Status";
import { Alert } from "@/components/ui/Alert";
import { router } from "expo-router";
import { fmt } from "@/utils/formatAmount";

export default function ProviderProfile({ params }: any) {
  const { t } = useTranslation();
  const o: Offering = params.o;
  const reviews = [
    { n: "Paul T.", r: 5, c: "Fast delivery and clean water." },
    { n: "Grace M.", r: 4, c: "Fair price. Driver called before arriving." },
    { n: "Ibrahim K.", r: 3, c: "Slightly late but good communication." },
  ];
  const [tab, setTab] = useState("about");
  return (
    <Screen
      title={t("Provider")}
      footer={
        <Button
          tone="water"
          onPress={() =>
            router.push("water.offer", {
              req: params.req ?? {
                type: o.waterType,
                unit: o.unit,
                qty: o.min,
                delivery: true,
                loc: SAVED_SEL[0],
              },
              o,
            })
          }
        >
          {t("View offer")}
        </Button>
      }
    >

      <div className="flex items-center gap-3">
        <Avatar name={o.provider} size={60} />
        <div>
          <Text className="font-head font-semibold text-xl leading-6">
            {o.provider}
          </Text>
          <Verified ok={o.verified} />
          <div className="flex items-center gap-1 mt-1">
            <Stars n={o.rating} />
            <span className="text-sm text-mute">
              {o.rating} · {o.reviews} {t("reviews")}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Tabs
          tone="water"
          value={tab}
          onChange={setTab}
          options={[
            { id: "about", label: t("About") },
            { id: "reviews", label: t("Reviews") },
          ]}
        />
      </div>
      {tab === "about" ? (
        <>
          <Section title={t("Water source")}>
            <List>
              <Row
                icon="Droplets"
                tone="water"
                title={o.sourceName}
                sub={t(WT_EN(o.waterType))}
                // chevron={false}
                trailing={
                  <Status
                    s={
                      o.quality === "EXPIRED"
                        ? "FAILED_Q"
                        : o.quality === "PASSED"
                          ? "PASSED"
                          : "NOT_TESTED"
                    }
                  />
                }
              />
            </List>
            {o.quality === "EXPIRED" && (
              <div className="mt-2">
                <Alert kind="warning" title={t("Quality test expired")}>
                  {t(
                    "The last lab test has expired. Consider another provider for drinking water.",
                  )}
                </Alert>
              </div>
            )}
          </Section>
          <Section title={t("Service area")}>
            <div className="rounded-2xl overflow-hidden border border-line">
              <MapView
                height={180}
                markers={[
                  {
                    id: o.id,
                    x: o.x,
                    y: o.y,
                    kind: "water",
                    label: o.provider,
                  },
                ]}
                coverage={[{ x: o.x, y: o.y, r: 30 }]}
                zones={false}
              />
            </div>
            <p className="text-[13px] text-mute mt-2">
              {t("Radius coverage")} · 5 km
            </p>
          </Section>
          <Section title={t("Fulfilment")}>
            <List>
              <Row
                icon="Truck"
                title={t("Delivery")}
                sub={
                  o.delivery
                    ? `${t("From")} ${fmt(o.deliveryFee)}`
                    : t("Not available")
                }
                chevron={false}
              />
              <Row
                icon="Store"
                title={t("Pickup")}
                sub={o.pickup ? t("Available") : t("Not available")}
                chevron={false}
              />
            </List>
          </Section>
        </>
      ) : (
        <div className="mt-4 space-y-4">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-xl border border-line p-3">
              <div className="flex justify-between">
                <span className="font-medium text-sm">{r.n}</span>
                <Stars n={r.r} />
              </div>
              <p className="text-sm text-mute mt-1">{r.c}</p>
            </div>
          ))}
          <DemoTag />
        </div>
      )}
    </Screen>
  );
}
