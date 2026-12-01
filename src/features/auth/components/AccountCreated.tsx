import { Button } from "@/components/ui/Button";
import { router } from "expo-router";
import { PartyPopper } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";

export default function AccountCreated() {
  const { t } = useTranslation();

  return (
    <View className="text-center pt-16 anim-fade">
      <View className="size-20 rounded-full bg-leaf-soft text-leaf grid place-items-center mx-auto mb-5">
        <PartyPopper size={40} />
      </View>
      <Text className="font-head font-semibold text-2xl">
        {t("Account created")}
      </Text>
      <Text className="text-mute mt-2 mb-8">
        {t(
          "Your phone is verified. One more step to personalize your account.",
        )}
      </Text>
      <Button onPress={() => router.replace("/(app)/context-selector")}>
        {t("Continue")}
      </Button>
    </View>
  );
}
