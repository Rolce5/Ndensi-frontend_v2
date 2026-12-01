import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Status } from "@/components/ui/Status";
import { Row } from "@/components/ui/Row";
import { List } from "@/components/ui/List";
import { Stars } from "@/components/ui/Stars";

import { ORDERS } from "@/constants/data";

import { num,  UNIT_EN } from "@/utils/utils";
import { fmt } from "@/utils/formatAmount";
import SummaryLine from "../components/SummaryLine";

export default function OrderTx() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();

  const o = ORDERS.find((order: any) => String(order.id) === String(id));

  if (!o) {
    return (
      <Screen title={t("Transaction details")}>
        <View className="mt-3">
          <Text className="text-sm leading-5 text-mute">
            {t("The transaction for this order could not be found.")}
          </Text>
        </View>
      </Screen>
    );
  }

  const paymentStatus =
    o.payment === "Cash on delivery"
      ? "NOT_REQUIRED"
      : o.confirmed
        ? "SUCCEEDED"
        : "PROCESSING";

  const paymentStatusLabel =
    paymentStatus === "NOT_REQUIRED"
      ? t("Not required")
      : paymentStatus === "SUCCEEDED"
        ? t("Succeeded")
        : t("Processing");

  const handleReportProblem = () => {
    router.push({
      pathname: "/(app)/(customer)/complaint",
      params: { subject: o.ref },
    });
  };

  return (
    <Screen
      title={t("Transaction details")}
      sub={o.ref}
      footer={
        <Button
          variant="secondary"
          icon="MessageSquareWarning"
          onPress={handleReportProblem}
        >
          {t("Report a problem")}
        </Button>
      }
    >
      {/* Order summary */}
      <View className="rounded-2xl border border-line bg-white p-4">
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-sm text-mute">
            {t("Status")}
          </Text>

          <Status s={o.status} />
        </View>

        <View className="gap-3">
          <SummaryLine
            label={t("Provider")}
            value={o.provider}
          />

          <SummaryLine
            label={t("Water")}
            value={`${num(o.qty)} ${t(UNIT_EN[o.unit])}`}
          />

          <SummaryLine
            label={t("Water total")}
            value={fmt(o.waterTotal)}
          />

          <SummaryLine
            label={t("Delivery fee")}
            value={fmt(o.deliveryFee)}
          />

          <SummaryLine
            label={t("NDENSI platform fee")}
            value={fmt(o.platformFee)}
          />

          <View className="my-1 border-t border-dashed border-line" />

          <View className="flex-row items-center justify-between">
            <Text className="font-head text-base font-semibold text-ink">
              {t("Total")}
            </Text>

            <Text className="font-head text-lg font-bold text-water">
              {fmt(o.total)}
            </Text>
          </View>
        </View>
      </View>

      {/* Payment information */}
      <Section
        title={t("Payment")}
        className="mt-5"
      >
        <List>
          <Row
            icon="Wallet"
            title={t(o.payment)}
            sub={
              paymentStatus === "NOT_REQUIRED"
                ? t("No online payment required")
                : paymentStatus === "SUCCEEDED"
                  ? t("Payment completed successfully")
                  : t("Payment is being processed")
            }
            tone="water"
          />

          <Row
            icon="Receipt"
            title={t("Payment status")}
            trailing={
              <Text
                className={`text-sm font-semibold ${
                  paymentStatus === "SUCCEEDED"
                    ? "text-leaf"
                    : paymentStatus === "PROCESSING"
                      ? "text-gold"
                      : "text-mute"
                }`}
              >
                {paymentStatusLabel}
              </Text>
            }
          />

          <Row
            icon="MapPin"
            title={t("Delivery location")}
            sub={o.location}
          />

          <Row
            icon="Hash"
            title={t("Reference")}
            sub={o.ref}
          />
        </List>
      </Section>

      {/* Customer rating */}
      {o.rated ? (
        <Section
          title={t("Your rating")}
          className="mt-5"
        >
          <View className="rounded-2xl border border-line bg-white p-4">
            <Stars n={o.rated} size={20} />
            <Text className="mt-2 text-xs text-mute">
              {t("You rated this order {{rating}} out of 5.", {
                rating: o.rated,
              })}
            </Text>
          </View>
        </Section>
      ) : null}
    </Screen>
  );
}
