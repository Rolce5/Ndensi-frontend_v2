import { router } from "expo-router";
import { Bell, MapPin } from "lucide-react-native";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Steps } from "@/components/ui/Steps";

import { clearRegistrationOnboardingPending } from "@/features/onboarding/utils/profile-setup";
import { useAuth } from "@/providers/AuthProvider";
import { useDevicePermissions } from "../hooks/useDevicePermissions";

const permissionSteps = [
  {
    icon: MapPin,
    tone: "water",
    title: "permissions.location.title",
    description: "permissions.location.description",
    allow: "permissions.location.allow",
    skip: "permissions.location.skip",
  },
  {
    icon: Bell,
    tone: "waste",
    title: "permissions.notifications.title",
    description: "permissions.notifications.description",
    allow: "permissions.notifications.allow",
    skip: "permissions.notifications.skip",
  },
] as const;

export default function PermissionsScreen() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const [step, setStep] = useState(0);

  const { requestLocation, requestNotifications } = useDevicePermissions();

  const current = permissionSteps[step];
  const StepIcon = current.icon;

  const finish = async () => {
    try {
      await clearRegistrationOnboardingPending(user?.id);
    } catch (error) {
      console.warn("Unable to clear onboarding status:", error);
    }

    router.replace("/(app)/(customer)/(tabs)" as never);
  };

  const continueFlow = async (requestPermission: boolean) => {
    try {
      if (step === 0 && requestPermission) {
        await requestLocation();
      }

      if (step === 1 && requestPermission) {
        await requestNotifications();
      }
    } catch (error) {
      console.warn("Permission request failed:", error);
    }

    if (step === 0) {
      setStep(1);
    } else {
      await finish();
    }
  };

  const iconColor = current.tone === "water" ? "#0E6BA8" : "#1F7A4D";

  return (
    <View className="flex-1 bg-paper px-5 pb-6 pt-8">
      <Steps n={step + 1} of={2} tone={current.tone} />

      <View className="flex-1 items-center justify-center">
        <View
          className={`h-32 w-32 items-center justify-center rounded-full ${
            current.tone === "water" ? "bg-aqua-soft" : "bg-leaf-soft"
          }`}
        >
          <StepIcon size={52} color={iconColor} />
        </View>

        <Text className="mt-8 text-center font-heading text-2xl font-semibold text-ink">
          {t(current.title)}
        </Text>

        <Text className="mt-3 max-w-[300px] text-center leading-6 text-mute">
          {t(current.description)}
        </Text>
      </View>

      <Button tone={current.tone} onPress={() => void continueFlow(true)}>
        {t(current.allow)}
      </Button>

      <Pressable
        onPress={() => void continueFlow(false)}
        className="mt-2 min-h-12 items-center justify-center"
      >
        <Text className="text-sm text-mute">{t(current.skip)}</Text>
      </Pressable>
    </View>
  );
}
