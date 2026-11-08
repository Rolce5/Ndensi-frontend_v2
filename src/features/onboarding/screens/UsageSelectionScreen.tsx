import { isAxiosError } from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { FlowLoader } from "@/components/ui/FlowLoader";
import { Radios } from "@/components/ui/Radios";
import { useAuth } from "@/providers/AuthProvider";
import {
  createCustomerProfile,
  getCurrentCustomerProfile,
} from "../api/profile.api";
import {
  hasPendingRegistrationOnboarding,
  markProfileSetupComplete,
  type ProfileSetupKind,
} from "../utils/profile-setup";

type UsageChoice = ProfileSetupKind;

export default function UsageSelectionScreen() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [choice, setChoice] = useState<UsageChoice | null>(null);
  const [checkingProfile, setCheckingProfile] = useState(true);
  const [hasExistingCustomerProfile, setHasExistingCustomerProfile] =
    useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkExistingCustomer() {
      try {
        await getCurrentCustomerProfile();
        if (!active) return;

        if (user?.id && (await hasPendingRegistrationOnboarding(user.id))) {
          setHasExistingCustomerProfile(true);
          setCheckingProfile(false);
          return;
        }

        await markProfileSetupComplete(user?.id, "CUSTOMER");
        router.replace("/(app)/profile" as never);
      } catch (caught) {
        if (!active) return;

        if (isAxiosError(caught) && caught.response?.status === 404) {
          setCheckingProfile(false);
          return;
        }

        setError(
          caught instanceof Error
            ? caught.message
            : t("onboarding.profileLookupFailed"),
        );
        setCheckingProfile(false);
      }
    }

    void checkExistingCustomer();

    return () => {
      active = false;
    };
  }, [t, user?.id]);

  async function continueSetup() {
    if (!choice || saving) return;

    if (choice === "ORGANIZATION") {
      router.push("/(app)/organization");
      return;
    }

    if (!user?.id || !user.firstName?.trim() || !user.lastName?.trim()) {
      setError(t("onboarding.missingAccountName"));
      return;
    }

    setSaving(true);
    setError("");

    try {
      if (hasExistingCustomerProfile) {
        await markProfileSetupComplete(user.id, "CUSTOMER");
        router.replace("/(app)/permissions" as never);
        return;
      }

      await createCustomerProfile({
        type: "INDIVIDUAL",
        userId: user.id,
        firstName: user.firstName.trim(),
        lastName: user.lastName.trim(),
        ...(user.phone ? { phone: user.phone } : {}),
        ...(user.email ? { email: user.email } : {}),
      });

      await markProfileSetupComplete(user.id, "CUSTOMER");
      router.replace("/(app)/permissions" as never);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("onboarding.profileCreationFailed"),
      );
    } finally {
      setSaving(false);
    }
  }

  if (checkingProfile) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="flex-grow justify-center px-5 py-10"
    >
      <Text className="font-heading text-3xl font-semibold text-ink">
        {t("onboarding.usageTitle")}
      </Text>
      <Text className="mb-6 mt-2 leading-6 text-mute">
        {t("onboarding.usageDescription")}
      </Text>

      <Radios
        value={choice ?? ""}
        onChange={(value) => setChoice(value || null)}
        options={[
          {
            id: "CUSTOMER",
            label: t("onboarding.customer"),
            sub: t("onboarding.customerDescription"),
            icon: "UserRound",
          },
          {
            id: "ORGANIZATION",
            label: t("onboarding.organization"),
            sub: t("onboarding.organizationDescription"),
            icon: "Building2",
          },
        ]}
      />

      {error ? (
        <Text className="mb-4 mt-2 text-sm text-bad">{error}</Text>
      ) : null}

      <View className="mt-5">
        <Button
          tone="waste"
          loading={saving}
          disabled={!choice || saving}
          onClick={() => void continueSetup()}
        >
          {t("onboarding.continue")}
        </Button>
      </View>
    </ScrollView>
  );
}
