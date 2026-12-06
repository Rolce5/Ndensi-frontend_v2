import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { getAuthenticatedLandingRoute } from "@/features/onboarding/utils/profile-setup";
import { useAuth } from "@/providers/AuthProvider";
import { AuthHeader } from "../components/AuthHeader";

export default function LoginScreen() {
  const { t } = useTranslation();
  const { signIn } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError("");

    if (!identifier.trim() || !password) {
      setError(t("auth.credentialsRequired"));
      return;
    }

    setBusy(true);

    try {
      const currentUser = await signIn({
        identifier: identifier.trim(),
        password,
      });

      const destination = await getAuthenticatedLandingRoute(
        currentUser.id,
        currentUser.roles,
        currentUser.workspaces,
      );
      router.replace(destination as never);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : t("auth.loginFailed"),
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="px-5 pb-10 pt-6"
      keyboardShouldPersistTaps="handled"
    >
      <AuthHeader
        title={t("auth.welcomeBack")}
        subtitle={t("auth.loginDescription")}
      />

      {error ? <Text className="mb-4 text-sm text-bad">{error}</Text> : null}

      <View className="gap-3">
        <Field
          label={t("auth.phoneOrEmail")}
          value={identifier}
          onChange={setIdentifier}
          placeholder="+237 6 70 12 34 56"
          autoCapitalize="none"
        />

        <Field
          label={t("auth.password")}
          value={password}
          onChange={setPassword}
          secureTextEntry
        />
      </View>

      <View className="mt-2 items-end">
        <Pressable
          onPress={() => router.push("/(auth)/forgot-password")}
          className="min-h-11 justify-center"
        >
          <Text className="font-medium text-aqua">
            {t("auth.forgotPassword")}
          </Text>
        </Pressable>
      </View>

      <View className="mt-4">
        <Button
          tone="water"
          loading={busy}
          disabled={busy}
          onPress={() => void submit()}
        >
          {t("auth.login")}
        </Button>
      </View>

      <View className="mt-6 flex-row flex-wrap justify-center">
        <Text className="text-sm text-mute">{t("auth.newToNdensi")} </Text>

        <Pressable onPress={() => router.push("/(auth)/register")}>
          <Text className="font-semibold text-aqua">
            {t("auth.createAccount")}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
