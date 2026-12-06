import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import Lines from "@/components/ui/Lines";
import { ListingRow } from "@/components/ui/ListingRow";
import { Qty } from "@/components/ui/Qty";
import { fmt } from "@/utils/formatAmount";
import { UNIT_EN } from "@/utils/utils";
import { useState } from "react";
import { View, Text } from "react-native";
import { useWasteListing } from "../hooks/useWasteListing";
import { router, useLocalSearchParams } from "expo-router";
import { useRequestWaste } from "../hooks/useRequestWaste";
import { useTranslation } from "react-i18next";
import { CreateWasteRequestPayload } from "../types";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { Select } from "@/components/ui/Select";

const REQUEST_EXPIRY_OPTIONS = [
  { id: '6', label: '6 hours' },
  { id: '12', label: '12 hours' },
  { id: '24', label: '24 hours (Recommended)' },
  { id: '48', label: '48 hours' },
  { id: '72', label: '72 hours' },
];

export default function RequestMaterial({ params }: any) {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { t } = useTranslation();
  const {
    wasteListing,
    isLoading: isListingLoading,
    isError: isListingError,
  } = useWasteListing(id ?? null);

  const {
    requestWaste: submitWasteRequest,
    isLoading: isSubmitting,
    error: submitError,
  } = useRequestWaste();

  const [qty, setQty] = useState(
    Math.min(
      wasteListing?.quantity?.available,
      wasteListing?.quantity.unit === "KILOGRAM" ? 50 : 1,
    ),
  );
  const [msg, setMsg] = useState("");
  const [expiryHours, setExpiryHours] = useState('24');

const requestExpiresAt = new Date(
  Date.now() + Number(expiryHours) * 60 * 60 * 1000,
).toISOString();
  const [e, setE] = useState("");
  const est =
    wasteListing?.transactionMode === "SALE"
      ? wasteListing.pricing?.unitPrice * qty
      : "Free";

  //   useEffect(() => {
  //   if (!wasteListing?.quantity) return;

  //   const available = wasteListing.quantity.available;

  //   setQty(
  //     Math.min(
  //       available,
  //       wasteListing.quantity.unit === 'KILOGRAM' ? 50 : 1,
  //     ),
  //   );
  // }, [
  //   wasteListing?.quantity?.available,
  //   wasteListing?.quantity?.unit,
  // ]);

  if (isListingLoading) {
    return <Text>{t("Loading listing...")}</Text>;
  }

  if (isListingError || !wasteListing) {
    return <Text>{t("Unable to load waste listing.")}</Text>;
  }

  const handleRequestWaste = async () => {
    setE("");
    if (
      !Number.isFinite(qty) ||
      qty <= 0 ||
      qty > wasteListing?.quantity?.available
    ) {
      setE(
        `${t("Enter a quantity above zero and up to")} ${wasteListing?.quantity?.available}`,
      );
      return;
    }

    try {
      const payload: CreateWasteRequestPayload = {
        // requesterProviderId: activeProviderId,
        quantity: qty,
        message: msg.trim(),
        expiresAt: requestExpiresAt,
      };

      const wasteRequest = await submitWasteRequest({
        listingId: wasteListing.id,
        payload,
      });

      router.replace({
        pathname: "/(app)/(recycler)/(tabs)/requests/done",
        params: { id: wasteRequest.id },
      });
    } catch (error) {
      setE(
    getErrorMessage(
      error,
      t('Unable to submit waste request.'),
    ),
  );
    }
    const id = requestWaste(wasteListing.id, qty, msg.trim());
    router.replace({
      pathname: "/(app)/(recycler)/(tabs)/requests/done",
      params: { id },
    });
  };
  return (
    <Screen
      title={t("Request material")}
      sub={wasteListing.title}
      footer={
        <Button icon="Send"     onPress={handleRequestWaste}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? t('Submitting...')
            : t('Submit request')}
        </Button>
      }
    >
      <View className="bg-white rounded-2xl border border-line overflow-hidden mb-4">
        <ListingRow
          l={wasteListing}
          //  dist
        />
      </View>
      <Text className="text-sm font-medium mb-2">{t("Quantity needed")}</Text>
      <View className="bg-white border border-line rounded-2xl p-4 mb-1">
        <Qty
          tone="waste"
          value={qty}
          onChange={(v: number) => {
            setQty(v);
            setE("");
          }}
          min={Math.min(wasteListing?.quantity?.available, 0.01)}
          max={wasteListing?.quantity?.available}
          step={
            wasteListing?.quantity.unit === "KILOGRAM"
              ? 10
              : wasteListing?.quantity.unit === "TONNE" ||
                  wasteListing?.quantity.unit === "CUBIC_METER"
                ? 0.1
                : 1
          }
          unit={`${t(UNIT_EN[wasteListing?.quantity.unit])} (max ${wasteListing?.quantity?.available})`}
        />
      </View>
      {e && <Text className="text-[13px] text-bad">{e}</Text>}
      <View className="h-4" />
      <Field
        label={t("Message to producer")}
        multiline
        value={msg}
        onChange={setMsg}
        placeholder={t("When can you collect?")}
      />
      <Select
  label={t('Request expiration')}
  value={expiryHours}
  options={REQUEST_EXPIRY_OPTIONS}
  onChange={setExpiryHours}
  tone="waste"
/>

      <View className="bg-white rounded-2xl border border-line p-4">
        <Lines
          rows={[
            [
              t("Estimated"),
              wasteListing?.transactionMode === "FREE" ? t("Free") : fmt(est),
            ],
          ]}
        />
      </View>
    </Screen>
  );
}
