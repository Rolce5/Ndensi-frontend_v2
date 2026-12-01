// import React, { useState } from "react";
// import {
//   Text,
//   View,
// } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";

// import { Screen } from "@/components/layout/Screen";
// import {Button} from "@/components/ui/Button";
// import {Field} from "@/components/ui/Field";
// import { Icon } from "@/components/ui/Icon";
// import { Alert } from "@/components/ui/Alert";
// import { Radios } from "@/components/ui/Radios";

// import {
//   fmt,
//   getOrderTotal,
//   getPlatformFee,
//   num,
//   priceFor,
//   UNIT_EN,
//   WT_EN,
// } from "../utils/water.utils";
// import type {
//   Offering,
//   PaymentMethod,
//   WaterRequest,
// } from "../types/water.types";
// import { createWaterOrder } from "../data";

// type Params = {
//   data?: string;
// };

// const PAYMENT_OPTIONS = [
//   {
//     id: "MTN_MOMO",
//     label: "MTN Mobile Money",
//     icon: "Smartphone",
//   },
//   {
//     id: "ORANGE_MONEY",
//     label: "Orange Money",
//     icon: "Smartphone",
//   },
//   {
//     id: "CASH",
//     label: "Cash on delivery",
//     icon: "Banknote",
//   },
// ];

// export default function WaterReview() {
//   const router = useRouter();
//   const params = useLocalSearchParams<Params>();

//   const payload = params.data
//     ? JSON.parse(params.data)
//     : {};

//   const offering = payload.offering as Offering;
//   const request = payload.request as WaterRequest;

//   const [payment, setPayment] =
//     useState<PaymentMethod>("CASH");

//   const [phone, setPhone] = useState("");
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   if (!offering || !request) {
//     return (
//       <Screen title="Review order">
//         <Text className="text-sm text-mute">
//           Your order information could not be loaded.
//         </Text>
//       </Screen>
//     );
//   }

//   const price = priceFor(offering, request);
//   const platformFee = getPlatformFee(price.water);
//   const total = getOrderTotal(offering, request);

//   function confirmOrder() {
//     if (!price.within) {
//       setError("This provider cannot fulfil the requested quantity.");
//       return;
//     }

//     if (payment !== "CASH") {
//       const cleanedPhone = phone.replace(/\s/g, "");

//       if (!/^(6\d{8}|\+2376\d{8})$/.test(cleanedPhone)) {
//         setError("Enter a valid Cameroon mobile money number.");
//         return;
//       }
//     }

//     setError("");
//     setBusy(true);

//     try {
//       const order = createWaterOrder({
//         provider: offering.provider,
//         qty: price.qty,
//         unit: offering.unit,
//         location: request.delivery
//           ? request.loc?.label ?? "Delivery location"
//           : offering.sourceName,
//         payment:
//           PAYMENT_OPTIONS.find((item) => item.id === payment)
//             ?.label ?? "Cash on delivery",
//         delivery: request.delivery,
//         total,
//         status: "PENDING",
//       });

//       router.replace({
//         pathname: "/(app)/(customer)/water/done",
//         params: {
//           id: order.id,
//         },
//       });
//     } catch {
//       setError("Unable to submit your order. Please try again.");
//       setBusy(false);
//     }
//   }

//   return (
//     <Screen
//       title="Review order"
//       footer={
//         <Button
//           tone="water"
//           loading={busy}
//           disabled={busy || !price.within}
//           icon="Check"
//           onPress={confirmOrder}
//         >
//           Confirm order · {fmt(total)}
//         </Button>
//       }
//     >
//       {/* Order information */}
//       <View className="overflow-hidden rounded-2xl border border-line bg-white">
//         <InfoRow
//           icon="Droplets"
//           title={offering.provider}
//           sub={`${num(price.qty)} ${UNIT_EN[offering.unit]} · ${WT_EN(offering.waterType)}`}
//         />

//         <View className="mx-4 h-px bg-line" />

//         <InfoRow
//           icon={request.delivery ? "MapPin" : "Store"}
//           title={
//             request.delivery
//               ? "Delivery to"
//               : "Pickup from provider"
//           }
//           sub={
//             request.delivery
//               ? `${request.loc?.label ?? "Location not selected"}${
//                   request.loc?.locality
//                     ? ` · ${request.loc.locality}`
//                     : ""
//                 }`
//               : offering.sourceName
//           }
//         />

//         <View className="mx-4 h-px bg-line" />

//         <InfoRow
//           icon="Zap"
//           title="Urgency"
//           sub={
//             request.urg === "EMERGENCY"
//               ? "Emergency"
//               : request.urg === "URGENT"
//                 ? "Urgent"
//                 : "Standard"
//           }
//         />
//       </View>

//       {/* Payment */}
//       <View className="mt-6">
//         <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//           Payment method
//         </Text>

//         <Radios
//           tone="water"
//           value={payment}
//           onChange={(value) => {
//             setPayment(value as PaymentMethod);
//             setError("");
//           }}
//           options={PAYMENT_OPTIONS.map((item) => ({
//             id: item.id,
//             label: item.label,
//             icon: item.icon,
//           }))}
//         />

//         {payment !== "CASH" && (
//           <View className="mt-4">
//             <Field
//               label="Mobile money number"
//               value={phone}
//               onChange={setPhone}
//               placeholder="6XX XXX XXX"
//               keyboardType="number-pad"
//               hint="You will approve the payment on your phone after the provider accepts."
//             />
//           </View>
//         )}
//       </View>

//       {/* Price breakdown */}
//       <View className="mt-6">
//         <Text className="mb-3 font-heading text-sm font-semibold text-ink">
//           Price breakdown
//         </Text>

//         <View className="rounded-2xl border border-line bg-white p-4">
//           <PriceLine
//             label="Water"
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
//         </View>
//       </View>

//       {error ? (
//         <View className="mt-4">
//           <Alert kind="error" title="Unable to confirm order">
//             {error}
//           </Alert>
//         </View>
//       ) : null}

//       <View className="mt-4">
//         <Alert kind="info" title="Payment information">
//           Your order will be sent to the provider for acceptance.
//           No payment is collected at this stage. Mobile money
//           payment is a prototype flow; no real transaction occurs.
//         </Alert>
//       </View>
//     </Screen>
//   );
// }

// function InfoRow({
//   icon,
//   title,
//   sub,
// }: {
//   icon: string;
//   title: string;
//   sub: string;
// }) {
//   return (
//     <View className="flex-row items-center gap-3 p-4">
//       <View className="h-10 w-10 items-center justify-center rounded-xl bg-aqua-soft">
//         <Icon name={icon} color="#0E6BA8" />
//       </View>

//       <View className="min-w-0 flex-1">
//         <Text className="text-sm font-semibold text-ink">
//           {title}
//         </Text>
//         <Text className="mt-1 text-xs leading-5 text-mute">
//           {sub}
//         </Text>
//       </View>
//     </View>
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
//           strong ? "font-bold text-ink" : "text-mute"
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

import { useState } from "react";
import { priceFor } from "../utils/water.utils";
import { Screen } from "@/components/layout/Screen";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";
import { Field } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Alert";
import { Radios } from "@/components/ui/Radios";
import { View } from "react-native";
import { UNIT_EN, WT_EN } from "@/utils/utils";
import { Offering } from "../types/water.types";
import Lines from "@/components/ui/Lines";
import { fmt } from "@/utils/formatAmount";

const PAYMENTS = [
  { id: "MTN_MOMO", label: "MTN Mobile Money", icon: "Smartphone" },
  { id: "ORANGE_MONEY", label: "Orange Money", icon: "Smartphone" },
  { id: "CASH", label: "Cash on delivery", icon: "Banknote" },
];
export default function WaterReview({ params }: any) {
  const { t, placeOrder, replace, guard } = useApp();
  const { o, req } = params as { o: Offering; req: any };
  const [pay, setPay] = useState("CASH");
  const [phone, setPhone] = useState("670123456");
  const [busy, setBusy] = useState(false);
  const p = priceFor(o, req);
  const fee = Math.round(p.water * 0.05);
  const total = p.water + p.delivery + fee;
  const confirm = () =>
    guard("order", () => {
      setBusy(true);
      setTimeout(() => {
        const id = placeOrder(
          o,
          p.qty,
          o.unit,
          req.loc?.label ?? "Pickup",
          pay === "CASH"
            ? "Cash on delivery"
            : PAYMENTS.find((x) => x.id === pay)!.label,
          req.delivery,
        );
        replace("water.done", { id });
      }, 900);
    });
  return (
    <Screen
      title={t("Review order")}
      footer={
        <Button tone="water" loading={busy} icon="Check" onPress={confirm}>
          {t("Confirm order")} · {fmt(total)}
        </Button>
      }
    >
      <List>
        <Row
          icon="Droplets"
          tone="water"
          title={o.provider}
          sub={`${p.qty} ${t(UNIT_EN[o.unit])} · ${t(WT_EN(o.waterType))}`}
          chevron={false}
        />
        <Row
          icon={req.delivery ? "MapPin" : "Store"}
          title={req.delivery ? t("Delivery to") : t("Pickup from provider")}
          sub={
            req.delivery
              ? `${req.loc?.label} · ${req.loc?.locality}`
              : o.sourceName
          }
          chevron={false}
        />
        <Row
          icon="Zap"
          title={t("Urgency")}
          sub={t(
            req.urg === "STANDARD"
              ? "Standard"
              : req.urg === "URGENT"
                ? "Urgent"
                : "Emergency",
          )}
          chevron={false}
        />
      </List>
      <Section title={t("Payment method")}>
        <Radios
          tone="water"
          value={pay}
          onChange={setPay}
          options={PAYMENTS.map((x) => ({
            id: x.id,
            label: t(x.label),
            icon: x.icon,
          }))}
        />
        {pay !== "CASH" && (
          <View className="mt-3">
            <Field
              label={t("Mobile money number")}
              value={phone}
              onChange={setPhone}
              inputMode="tel"
              hint={t(
                "You will approve the payment on your phone after the provider accepts. Simulated.",
              )}
            />
          </View>
        )}
      </Section>
      <Section title={t("Price breakdown")}>
        <View className="bg-white rounded-2xl border border-line p-4">
          <Lines
            rows={[
              [t("Water"), fmt(p.water)],
              [t("Delivery fee"), fmt(p.delivery)],
              [t("NDENSI platform fee"), fmt(fee)],
            ]}
            total={fmt(total)}
            totalLabel={t("Total")}
          />
        </View>
      </Section>
      <View className="mt-4">
        <Alert kind="info">
          {t(
            "Your order is sent to the provider, who must accept it. Nothing is charged yet. This is a prototype: no real transaction occurs.",
          )}
        </Alert>
      </View>
    </Screen>
  );
}
