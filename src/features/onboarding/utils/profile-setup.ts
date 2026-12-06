import AsyncStorage from "@react-native-async-storage/async-storage";
import { isAxiosError } from "axios";

import { getCurrentCustomerProfile } from "../api/profile.api";
import type { components } from "@/generated/schema";

export type ProfileSetupKind = "CUSTOMER" | "ORGANIZATION";

const PROFILE_SETUP_KEY = "@ndensi/profile-setup";
const REGISTRATION_ONBOARDING_KEY = "@ndensi/registration-onboarding";

const ROLE_ROUTES: Record<string, string> = {
  CUSTOMER: "/(app)/(customer)/(tabs)",
  WATER_PROVIDER: "/(app)/(water-provider)",
  WASTE_PRODUCER: "/(app)/(waste-producer)",
  RECYCLER: "/(app)/(recycler)/(tabs)",
  PROCESSOR: "/(app)/(processor)",
  TRANSPORTER: "/(app)/(transporter)",
};

function getStorageKey(userId: string) {
  return `${PROFILE_SETUP_KEY}/${userId}`;
}

function getRegistrationOnboardingKey(userId: string) {
  return `${REGISTRATION_ONBOARDING_KEY}/${userId}`;
}

export async function markRegistrationOnboardingPending(
  userId: string | undefined,
): Promise<void> {
  if (!userId) return;

  await AsyncStorage.setItem(getRegistrationOnboardingKey(userId), "true");
}

export async function hasPendingRegistrationOnboarding(
  userId: string,
): Promise<boolean> {
  return (
    (await AsyncStorage.getItem(getRegistrationOnboardingKey(userId))) ===
    "true"
  );
}

export async function clearRegistrationOnboardingPending(
  userId: string | undefined,
): Promise<void> {
  if (!userId) return;

  await AsyncStorage.removeItem(getRegistrationOnboardingKey(userId));
}

export async function getProfileSetupKind(
  userId: string,
): Promise<ProfileSetupKind | null> {
  const savedKind = await AsyncStorage.getItem(getStorageKey(userId));

  return savedKind === "CUSTOMER" || savedKind === "ORGANIZATION"
    ? savedKind
    : null;
}

export async function markProfileSetupComplete(
  userId: string | undefined,
  kind: ProfileSetupKind,
): Promise<void> {
  if (!userId) {
    throw new Error("Cannot save profile setup without a user ID.");
  }

  await AsyncStorage.setItem(getStorageKey(userId), kind);
}

export async function getAuthenticatedLandingRoute(
  userId: string | undefined,
  roles: string[] = [],
  workspaces: components["schemas"]["WorkspaceResponse"][] = [],
): Promise<
  | "/(app)/profile-setup"
  | "/(app)/permissions"
  | "/(app)/(customer)/(tabs)"
  | "/(app)/context-selector"
  | "/(app)/(water-provider)"
  | "/(app)/(waste-producer)"
  | "/(app)/(recycler)/(tabs)"
  | "/(app)/(processor)"
  | "/(app)/(transporter)"
> {
  if (!userId) {
    return "/(app)/profile-setup";
  }

  if (await hasPendingRegistrationOnboarding(userId)) {
    return (await getProfileSetupKind(userId))
      ? "/(app)/permissions"
      : "/(app)/profile-setup";
  }

  const uniqueRoles = [...new Set(roles)];
  const workspaceRoles = [
    ...new Set(
      workspaces.flatMap((workspace) =>
        workspace.type ? [workspace.type.toUpperCase()] : [],
      ),
    ),
  ];

  if (workspaceRoles.length > 0) {
    const availableRoles = new Set(workspaceRoles);
    availableRoles.add("CUSTOMER");

    if (availableRoles.size > 1) {
      return "/(app)/context-selector";
    }

    return "/(app)/(customer)/(tabs)";
  }

  if (uniqueRoles.length > 1) {
    return "/(app)/context-selector";
  }

  if (uniqueRoles.length === 1) {
    const destination = ROLE_ROUTES[uniqueRoles[0]];

    if (destination) {
      return destination as
        | "/(app)/(customer)/(tabs)"
        | "/(app)/(water-provider)"
        | "/(app)/(waste-producer)"
        | "/(app)/(recycler)/(tabs)"
        | "/(app)/(processor)"
        | "/(app)/(transporter)";
    }
  }

  try {
    await getCurrentCustomerProfile();
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      return "/(app)/profile-setup";
    }

    throw error;
  }

  const setupKind = await getProfileSetupKind(userId);

  if (setupKind === "ORGANIZATION") {
    return "/(app)/context-selector";
  }

  if (
    roles.some((role) =>
      [
        "WATER_PROVIDER",
        "WASTE_PRODUCER",
        "RECYCLER",
        "PROCESSOR",
        "TRANSPORTER",
      ].includes(role),
    )
  ) {
    return "/(app)/context-selector";
  }

  return "/(app)/(customer)/(tabs)";
}
