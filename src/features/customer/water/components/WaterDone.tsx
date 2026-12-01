// import React from "react";
// import {
//   Text,
//   View,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Confirmed } from "@/components/ui/Confirmed";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { ORDERS } from "@/constants/data";
import { num, UNIT_EN } from "@/utils/utils";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

// import {Screen} from "@/components/layout/Screen";
// import {Button} from "@/components/ui/Button";
// import { Icon } from "@/components/ui/Icon";

// import { fmt, num, UNIT_EN } from "../utils/water.utils";
// import { getWaterOrder } from "../data";

// type Params = {
//   id?: string;
// };

// export default function WaterDone() {
//   const router = useRouter();
//   const params = useLocalSearchParams<Params>();

//   const order = params.id
//     ? getWaterOrder(params.id)
//     : undefined;

//   function trackOrder() {
//     if (!order) return;

//     router.replace({
//       pathname: "/(app)/(customer)/(tabs)/orders/[id]",
//       params: {
//         id: order.id,
//       },
//     });
//   }

//   function goHome() {
//     router.replace("/(app)/(customer)/(tabs)");
//   }

//   return (
//     <Screen
//       title=""
//       noBack
//       footer={
//         <View className="gap-2">
//           <Button
//             tone="water"
//             onPress={trackOrder}
//             disabled={!order}
//             icon="MapPinned"
//           >
//             Track order
//           </Button>

//           <Button
//             variant="secondary"
//             onPress={goHome}
//           >
//             Back to home
//           </Button>
//         </View>
//       }
//     >
//       <View className="flex-1 items-center justify-center py-8">
//         {/* Success icon */}
//         <View className="h-24 w-24 items-center justify-center rounded-full bg-leaf-soft">
//           <View className="h-16 w-16 items-center justify-center rounded-full bg-leaf">
//             <Icon name="Check" size={34} color="#FFFFFF" />
//           </View>
//         </View>

//         <Text className="mt-6 font-heading text-2xl font-bold text-ink">
//           Order submitted!
//         </Text>

//         <Text className="mt-2 max-w-[280px] text-center text-sm leading-6 text-mute">
//           Your order has been sent to the provider. We are waiting
//           for them to accept your request.
//         </Text>

//         {order && (
//           <View className="mt-7 w-full rounded-2xl border border-line bg-white p-4">
//             <View className="flex-row items-center justify-between">
//               <Text className="text-xs text-mute">
//                 ORDER REFERENCE
//               </Text>

//               <View className="rounded-full bg-warn-soft px-2.5 py-1">
//                 <Text className="text-[10px] font-bold text-warn">
//                   PENDING
//                 </Text>
//               </View>
//             </View>

//             <Text className="mt-1 font-heading text-lg font-bold text-ink">
//               {order.ref}
//             </Text>

//             <View className="my-4 h-px bg-line" />

//             <View className="flex-row items-center gap-3">
//               <View className="h-11 w-11 items-center justify-center rounded-xl bg-aqua-soft">
//                 <Icon name="Droplets" size={22} color="#0E6BA8" />
//               </View>

//               <View className="min-w-0 flex-1">
//                 <Text className="text-sm font-semibold text-ink">
//                   {order.provider}
//                 </Text>

//                 <Text className="mt-1 text-xs text-mute">
//                   {num(order.qty)} {UNIT_EN[order.unit]}
//                 </Text>
//               </View>
//             </View>

//             <View className="my-4 h-px bg-line" />

//             <View className="flex-row items-center justify-between">
//               <Text className="text-xs text-mute">
//                 Estimated total
//               </Text>

//               <Text className="font-heading text-base font-bold text-ink">
//                 {fmt(order.total)}
//               </Text>
//             </View>

//             <View className="mt-3 flex-row items-center justify-between">
//               <Text className="text-xs text-mute">
//                 Fulfilment
//               </Text>

//               <Text className="text-xs font-semibold text-ink">
//                 {order.delivery ? "Delivery" : "Pickup"}
//               </Text>
//             </View>
//           </View>
//         )}

//         {!order && (
//           <View className="mt-6 w-full rounded-2xl border border-warn/20 bg-warn-soft p-4">
//             <Text className="text-sm font-semibold text-warn">
//               Order details unavailable
//             </Text>

//             <Text className="mt-1 text-xs leading-5 text-warn">
//               The order may not be available in the temporary
//               prototype storage. Connect this screen to your
//               order API to retrieve it reliably.
//             </Text>
//           </View>
//         )}

//         <View className="mt-6 flex-row items-center gap-2">
//           <Icon name="Bell" size={15} color="#5B6B62" />
//           <Text className="text-xs text-mute">
//             You will be notified when the provider responds.
//           </Text>
//         </View>
//       </View>
//     </Screen>
//   );
// }

export function WaterDone({ params }: any) {
  const { t } = useTranslation();
  const o = ORDERS.find((x) => x.id === params.id)!;
  return (
    <Screen
      title={null}
      noBack
      footer={
        <>
          <Button
            tone="water"
            onPress={() =>
              router.push("/(app)/(customer)/(tabs)/orders/[id]/tracking", {
                id: o.id,
              })
            }
          >
            {t("Track order")}
          </Button>
          <Button variant="secondary" onPress={() => router.push("/(app)/(customer)/(tabs)")}>
            {t("Back to home")}
          </Button>
        </>
      }
    >
      <Confirmed
        title={t("Order submitted")}
        body={t("Waiting for the provider to accept. We will notify you.")}
        ref_={o.ref}
      >
        <List>
          <Row
            icon="Droplets"
            tone="water"
            title={o.provider}
            sub={`${num(o.qty)} ${t(UNIT_EN[o.unit])}`}
            // chevron={false}
            trailing={<Status s={o.status} />}
          />
        </List>
      </Confirmed>
    </Screen>
  );
}
