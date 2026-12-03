import { router } from "expo-router";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { hasSavedOrganizationOnboarding } from "@/features/organization-onboarding/context/OrganizationOnboardingContext";
import { useActiveContext } from "@/features/workspace/context/ActiveContextProvider";
import { useAuth } from "@/providers/AuthProvider";

const KNOWN_ROLES: ReadonlySet<string> = new Set([
  "CUSTOMER",
  "WATER_PROVIDER",
  "ORGANIZATION",
  "WASTE_PRODUCER",
  "RECYCLER",
  "PROCESSOR",
  "TRANSPORTER",
  "KIOSK_AGENT",
  "ADMIN",
  "ANALYTICS",
]);

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { signOut, user } = useAuth();
  const { activeContext, availableContexts } = useActiveContext();
  const [signingOut, setSigningOut] = useState(false);
  const [canResumeVerification, setCanResumeVerification] = useState(false);

  useEffect(() => {
    let active = true;

    if (!user?.id) {
      return;
    }

    hasSavedOrganizationOnboarding(user.id)
      .then((hasDraft) => {
        if (active) setCanResumeVerification(hasDraft);
      })
      .catch(() => {
        if (active) setCanResumeVerification(false);
      });

    return () => {
      active = false;
    };
  }, [user?.id]);

  const role = activeContext?.role ?? user?.roles?.[0];
  const translatedRole =
    role && KNOWN_ROLES.has(role)
      ? t(`roles.${role}`)
      : (role?.replaceAll("_", " ") ?? t("profile.customer"));
  const fullName = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();
  const displayName =
    fullName || user?.phone || user?.email || t("profile.account");
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleSignOut() {
    if (signingOut) return;

    setSigningOut(true);

    try {
      await signOut();
      router.replace("/(auth)/login");
    } catch (error) {
      setSigningOut(false);
      Alert.alert(
        t("profile.signOutFailedTitle"),
        error instanceof Error ? error.message : t("profile.signOutFailed"),
      );
    }
  }

  function confirmSignOut() {
    Alert.alert(t("profile.signOutTitle"), t("profile.signOutMessage"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("profile.signOut"),
        style: "destructive",
        onPress: () => void handleSignOut(),
      },
    ]);
  }

  return (
    <View className="flex-1 bg-paper">
      <ScrollView
        contentContainerClassName="px-5 pb-10 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-5 font-heading text-2xl font-semibold text-ink">
          {t("profile.title")}
        </Text>

        <View className="mb-5 flex-row items-center gap-4 rounded-2xl border border-line bg-white p-4">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-leaf-soft">
            {initials ? (
              <Text className="font-heading text-lg font-semibold text-leaf">
                {initials}
              </Text>
            ) : (
              <UserRound size={26} color="#1f7a4d" />
            )}
          </View>

          <View className="min-w-0 flex-1">
            <Text
              numberOfLines={1}
              className="font-heading text-lg font-semibold text-ink"
            >
              {displayName}
            </Text>
            {user?.phone ? (
              <Text className="mt-1 text-sm text-mute">{user.phone}</Text>
            ) : null}
            {user?.email ? (
              <Text numberOfLines={1} className="mt-1 text-sm text-mute">
                {user.email}
              </Text>
            ) : null}
          </View>
        </View>

        <View className="mb-5 rounded-2xl border border-line bg-white p-4">
          <Text className="mb-4 text-xs font-semibold uppercase tracking-wide text-mute">
            {t("profile.verification")}
          </Text>
          <VerificationRow
            icon={<Phone size={18} color="#1f7a4d" />}
            label={t("profile.phone")}
            provided={Boolean(user?.phone)}
            verified={user?.phoneVerified === true}
            verifiedLabel={t("profile.verified")}
            unverifiedLabel={t("profile.notVerified")}
            missingLabel={t("profile.notProvided")}
          />
          <View className="my-3 h-px bg-line" />
          <VerificationRow
            icon={<Mail size={18} color="#1f7a4d" />}
            label={t("profile.email")}
            provided={Boolean(user?.email)}
            verified={user?.emailVerified === true}
            verifiedLabel={t("profile.verified")}
            unverifiedLabel={t("profile.notVerified")}
            missingLabel={t("profile.notProvided")}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("profile.workspace", { role: translatedRole })}
          disabled={availableContexts.length < 2}
          onPress={() => router.push("/(app)/context-selector")}
          className="mb-5 min-h-16 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
        >
          <View className="h-10 w-10 items-center justify-center rounded-xl bg-aqua-soft">
            {role === "ORGANIZATION" ? (
              <Building2 size={20} color="#0e6ba8" />
            ) : (
              <UserRound size={20} color="#0e6ba8" />
            )}
          </View>
          <View className="flex-1">
            <Text className="text-xs text-mute">
              {t("profile.currentWorkspace")}
            </Text>
            <Text className="mt-0.5 font-semibold text-ink">
              {activeContext?.organizationName || translatedRole}
            </Text>
          </View>
          {availableContexts.length > 1 ? (
            <>
              <Text className="text-sm font-semibold text-aqua">
                {t("profile.switch")}
              </Text>
              <ChevronRight size={18} color="#5b6b62" />
            </>
          ) : null}
        </Pressable>

        <List>
          {canResumeVerification ? (
            <Row
              icon="BadgeCheck"
              tone="waste"
              title={t("profile.resumeVerification")}
              sub={t("profile.resumeVerificationHint")}
              onPress={() =>
                router.push("/(app)/organization/verification" as never)
              }
            />
          ) : null}
          <Row
            icon="MapPin"
            tone="water"
            title={t("Saved locations")}
            // onPress={() => router.push("/saved")}
          />
          <Row
            icon="Bell"
            title={t("Notifications")}
            // onPress={() => router.push("/notifications")}
          />
          <Row
            icon="Settings"
            title={t("Settings")}
            // onPress={() => router.push("/settings")}
          />
        </List>
        <List>
          <Row
            icon="MessageSquareWarning"
            tone="gold"
            title={t("Report a problem")}
            sub={t("Open a complaint")}
            // onPress={() => router.push("/complaint")}
          />
          <Row
            icon="LifeBuoy"
            title={t("Help and support")}
            // onPress={() => router.push("/help")}
          />
        </List>

        <View className="mb-5 flex-row items-start gap-3 rounded-2xl bg-aqua-soft p-4">
          <ShieldCheck size={20} color="#0e6ba8" />
          <Text className="flex-1 text-sm leading-5 text-ink">
            {t("profile.securityHint")}
          </Text>
        </View>

        <Button
          variant="danger"
          icon="LogOut"
          loading={signingOut}
          disabled={signingOut}
          onPress={confirmSignOut}
        >
          {t("profile.signOut")}
        </Button>

        <Text className="mt-6 text-center text-xs text-mute">
          {t("profile.version")}
        </Text>
      </ScrollView>
    </View>
  );
}

function VerificationRow({
  icon,
  label,
  provided,
  verified,
  verifiedLabel,
  unverifiedLabel,
  missingLabel,
}: {
  icon: ReactNode;
  label: string;
  provided: boolean;
  verified: boolean;
  verifiedLabel: string;
  unverifiedLabel: string;
  missingLabel: string;
}) {
  return (
    <View className="flex-row items-center gap-3">
      {icon}
      <Text className="flex-1 text-sm font-medium text-ink">{label}</Text>
      {!provided ? null : verified ? (
        <CheckCircle2 size={16} color="#1b7a43" />
      ) : (
        <XCircle size={16} color="#a96a05" />
      )}
      <Text
        className={
          !provided
            ? "text-xs text-mute"
            : verified
              ? "text-xs text-ok"
              : "text-xs text-warn"
        }
      >
        {!provided ? missingLabel : verified ? verifiedLabel : unverifiedLabel}
      </Text>
    </View>
  );
}
