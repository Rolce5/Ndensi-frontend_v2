import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Alert";

import { ORDERS } from "@/constants/data";
import { JOBS } from "../data";

export default function ConfirmDelivery() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();

  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const order = ORDERS.find(
    (item: any) => String(item.id) === String(id),
  );

  const job = order
    ? JOBS.find(
        (item: any) => String(item.id) === String(order.id),
      )
    : undefined;

  if (!order) {
    return (
      <Screen title={t("Confirm delivery")}>
        <Alert kind="error" title={t("Order not found")}>
          {t("This order could not be found.")}
        </Alert>
      </Screen>
    );
  }

  const expectedCode = String(job?.code ?? "0000");

  const isDelivery = Boolean(order.delivery);

  const handleConfirm = () => {
    if (code !== expectedCode) {
      setError(
        t("Code does not match. Ask the driver or provider."),
      );
      return;
    }

    // TODO: Call your confirm-delivery mutation/API here.
    // Only navigate after the confirmation succeeds.

    router.replace({
      pathname:
        "/(app)/(customer)/(tabs)/orders/[id]/rating",
      params: { id: String(order.id) },
    });
  };

  return (
    <Screen
      title={
        isDelivery
          ? t("Confirm delivery")
          : t("Confirm pickup")
      }
      footer={
        <Button
          tone="water"
          onPress={handleConfirm}
          disabled={code.length !== 4}
        >
          {t("Confirm")}
        </Button>
      }
    >
      <View className="gap-4 pt-2">
        <Text className="text-sm leading-6 text-mute">
          {t("Enter the confirmation code shared by the")}{" "}
          {isDelivery ? t("driver") : t("provider")}.
        </Text>

        <Field
          label={t("Confirmation code")}
          value={code}
          onChange={(value) => {
            setCode(value.replace(/\D/g, "").slice(0, 4));
            setError("");
          }}
          placeholder="0000"
          error={error}
          keyboardType="number-pad"
        />

        <Alert kind="info" title={t("Prototype")}>
          <View className="flex-row flex-wrap items-center gap-1">
            <Text className="text-sm text-mute">
              {t("The code is")}
            </Text>

            <Text className="font-mono text-sm font-bold text-ink">
              {expectedCode}
            </Text>
          </View>
        </Alert>
      </View>
    </Screen>
  );
}