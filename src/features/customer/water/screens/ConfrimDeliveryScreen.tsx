import { Screen } from "@/components/layout/Screen";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ORDERS } from "@/constants/data";
import { useState } from "react";
import { Text } from "react-native";
import { JOBS } from "../../orders/data";
// import { router } from "expo-router";
import { useTranslation } from "react-i18next";

export default function ConfirmDelivery({ params }: any) {
  const { t } = useTranslation();
  const o = ORDERS.find((x) => x.id === params.id)!;
  const job = JOBS.find((j) => j.id === o.id);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const expected = job?.code ?? "0000";

  const confirmDelivery = () => {
            if (code !== expected) {
              setErr(t("Code does not match. Ask the driver or provider."));
              return;
            }
            // call api and make sure the order is delivered before user can confirm delivery after confirm navigate to the rating screen
            // guard("deliver", () => {
            //   confirmDelivery(o.id);
            //   router.replace({pathname: "/(app)/(customer)/(tabs)/orders/[id]/rating", params: { id: o.id }});
            // });
          
  }
  return (
    <Screen
      title={o.delivery ? t("Confirm delivery") : t("Confirm pickup")}
      footer={
        <Button
          tone="water"
          onPress={confirmDelivery}
        >
          {t("Confirm")}
        </Button>
      }
    >
      <Text className="text-mute mb-4">
        {t("Enter the confirmation code shared by the")}{" "}
        {o.delivery ? t("driver") : t("provider")}.
      </Text>
      <Field
        label={t("Confirmation code")}
        value={code}
        onChange={(v: string) => {
          setCode(v.replace(/\D/g, "").slice(0, 4));
          setErr("");
        }}
        error={err}
        // inputMode="numeric"
        placeholder="0000"
      />
      <Alert kind="info" title={t("Prototype")}>
        {t("The code is")} <Text className="font-mono font-black">{expected}</Text>.
      </Alert>
    </Screen>
  );
}
