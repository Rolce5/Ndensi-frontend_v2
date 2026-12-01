import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { CheckCircle2, Star } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Alert";

import { ORDERS } from "@/constants/data";
import { TextBtn } from "@/components/ui/TextBtn";

export default function RateOrder() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const order = ORDERS.find(
    (item: any) => String(item.id) === String(id),
  );

  if (!order) {
    return (
      <Screen title={t("Rate your experience")}>
        <Alert kind="error" title={t("Order not found")}>
          {t("This order could not be found.")}
        </Alert>
      </Screen>
    );
  }

  const handleSubmit = () => {
    if (!rating) return;

    // TODO: Call your rating/review mutation here.
    // Include order.id, rating and comment in the request.

    router.replace({
      pathname:
        "/(app)/(customer)/(tabs)/orders/[id]/transaction",
      params: { id: String(order.id) },
    });
  };

  const handleSkip = () => {
    router.replace({
      pathname:
        "/(app)/(customer)/(tabs)/orders/[id]/transaction",
      params: { id: String(order.id) },
    });
  };

  return (
    <Screen
      title={t("Rate your experience")}
      noBack
      footer={
        <>
          <Button
            tone="water"
            disabled={!rating}
            onPress={handleSubmit}
          >
            {t("Submit review")}
          </Button>

          <TextBtn
            tone="water"
            onPress={handleSkip}
          >
            {t("Skip")}
          </TextBtn>
        </>
      }
    >
      {/* Completion message */}

      <View className="items-center py-6">
        <View className="mb-3 size-16 items-center justify-center rounded-full bg-leaf-soft">
          <CheckCircle2
            size={34}
            color="#1B5E20"
            strokeWidth={2}
          />
        </View>

        <Text className="font-head text-xl font-semibold text-ink">
          {t("Delivery completed")}
        </Text>

        <Text className="mt-1 text-sm text-mute">
          {order.provider}
        </Text>
      </View>

      {/* Star rating */}

      <View className="mb-6 flex-row items-center justify-center gap-2">
        {[1, 2, 3, 4, 5].map((value) => {
          const selected = value <= rating;

          return (
            <Pressable
              key={value}
              onPress={() => setRating(value)}
              accessibilityRole="button"
              accessibilityLabel={t("Rate {{rating}} out of 5", {
                rating: value,
              })}
              accessibilityState={{
                selected: rating === value,
              }}
              className="size-12 items-center justify-center"
            >
              <Star
                size={36}
                color={selected ? "#F9A825" : "#DCE1E3"}
                fill={selected ? "#F9A825" : "transparent"}
                strokeWidth={2}
              />
            </Pressable>
          );
        })}
      </View>

      {rating > 0 ? (
        <Text className="mb-4 text-center text-sm font-medium text-gold">
          {t(
            rating >= 4
              ? "Thank you for your positive feedback!"
              : "Thank you for sharing your experience.",
          )}
        </Text>
      ) : null}

      {/* Optional comment */}

      <Field
        label={t("Comment (optional)")}
        value={comment}
        onChange={setComment}
        multiline
        placeholder={t("Share your experience...")}
      />
    </Screen>
  );
}