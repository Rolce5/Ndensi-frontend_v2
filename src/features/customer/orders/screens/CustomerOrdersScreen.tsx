import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { Status } from "@/components/ui/Status";

import { fmt } from "@/utils/formatAmount";
import { num, UNIT_EN } from "@/utils/utils";

import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useWaterOrders } from "../hooks/useWaterOrders";
import { WaterOrderStatusGroup } from "../types";

export default function CustomerOrders() {
  const { t } = useTranslation();

  const [tab, setTab] = useState<WaterOrderStatusGroup>("ACTIVE");

  const { orders, isLoading, isError, error, totalElements, refetch } =
    useWaterOrders({
      perspective: "CUSTOMER",
      statusGroup: "ACTIVE",
    });

  const tabs: {
    id: WaterOrderStatusGroup;
    label: string;
    count: number;
  }[] = [
    {
      id: "ACTIVE",
      label: t("Active"),
      count: totalElements,
    },
    {
      id: "PAST",
      label: t("Past"),
      count: totalElements,
    },
  ];

  return (
    <Screen title={t("My orders")} noBack>
      {/* Order tabs */}
      <View className="flex-row rounded-xl bg-line/60 p-1">
        {tabs.map((item) => {
          const selected = tab === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => setTab(item.id)}
              className={`min-h-10 flex-1 flex-row items-center justify-center gap-2 rounded-lg px-3 ${
                selected ? "bg-white" : ""
              }`}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
            >
              <Text
                className={`text-sm font-semibold ${
                  selected ? "text-ink" : "text-mute"
                }`}
              >
                {item.label}
              </Text>

              <View
                className={`min-w-5 items-center rounded-full px-1.5 py-0.5 ${
                  selected ? "bg-aqua-soft" : "bg-white/60"
                }`}
              >
                <Text
                  className={`text-[10px] font-bold ${
                    selected ? "text-aqua-deep" : "text-mute"
                  }`}
                >
                  {item.count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Orders */}
      <View className="mt-4">
        {isLoading ? (
          <SkeletonList n={4} />
        ) : isError ? (
          <Empty
            icon="CircleAlert"
            title={t("Unable to load orders")}
            body={
              error instanceof Error
                ? error.message
                : t("Unable to load orders")
            }
            action={
              <Button tone="water" onPress={() => void refetch()}>
                {t("Try again")}
              </Button>
            }
          />
        ) : totalElements === 0 ? (
          <Empty
            icon="ReceiptText"
            title={
              tab === "ACTIVE" ? t("No active orders") : t("No past orders")
            }
            body={
              tab === "ACTIVE"
                ? t("Place a water order to see it here.")
                : t("Your completed orders will appear here.")
            }
            action={
              tab === "ACTIVE" ? (
                <Button
                  tone="water"
                  onPress={() => router.push("/(app)/(customer)/water")}
                >
                  {t("Order water")}
                </Button>
              ) : undefined
            }
          />
        ) : (
          <View className="gap-3">
            {orders.map((order: any) => (
              <Pressable
                key={order.id}
                onPress={() =>
                  router.push({
                    pathname: "/(app)/(customer)/(tabs)/orders/[id]",
                    params: { id: String(order.id) },
                  })
                }
                accessibilityRole="button"
                className="overflow-hidden rounded-2xl border border-line bg-white active:opacity-80"
              >
                {/* Order header */}
                <View className="flex-row items-center justify-between border-b border-line/70 px-4 py-3">
                  <View className="min-w-0 flex-1">
                    <Text className="text-[10px] font-bold uppercase tracking-wider text-mute">
                      {t("Order")} · {order.ref}
                    </Text>

                    <Text
                      className="mt-1 text-sm font-bold text-ink"
                      numberOfLines={1}
                    >
                      {order.provider}
                    </Text>
                  </View>

                  <Status s={order.status} />
                </View>

                {/* Order details */}
                <View className="flex-row items-center gap-3 px-4 py-3">
                  <View className="h-11 w-11 items-center justify-center rounded-xl bg-aqua-soft">
                    <Text className="text-xl">💧</Text>
                  </View>

                  <View className="min-w-0 flex-1">
                    <Text className="text-sm font-semibold text-ink">
                      {num(order.qty)} {t(UNIT_EN[order.unit] ?? order.unit)}
                    </Text>

                    <Text className="mt-0.5 text-xs text-mute">
                      {t("Water order")}
                    </Text>
                  </View>

                  <View className="items-end">
                    <Text className="text-[10px] font-medium text-mute">
                      {t("Total")}
                    </Text>

                    <Text className="mt-0.5 text-sm font-bold text-ink">
                      {fmt(order.total)}
                    </Text>
                  </View>
                </View>

                {/* Footer */}
                <View className="flex-row items-center justify-between border-t border-line/70 bg-paper/60 px-4 py-3">
                  <Text className="text-xs font-medium text-aqua-deep">
                    {t("View order details")}
                  </Text>

                  <Text className="text-base font-semibold text-aqua-deep">
                    →
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}
