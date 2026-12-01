import { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Status } from "@/components/ui/Status";
import { Timeline } from "@/components/ui/Timeline";
import { MapView } from "@/components/map";
import type {
  MapCoordinate,
  MapMarkerData,
} from "@/components/map";

import { Alert } from "@/components/ui/Alert";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { ORDERS } from "@/constants/data";
import { JOBS } from "../data";

export function jobProgress(s?: string) {
  return s === "ACCEPTED"
    ? 0.08
    : s === "PICKED_UP"
      ? 0.3
      : s === "IN_TRANSIT"
        ? 0.7
        : s === "DELIVERED" || s === "COMPLETED"
          ? 1
          : 0;
}

type TimelineState = "done" | "now" | "todo" | "bad";

type TimelineStep = {
  label: string;
  sub?: string;
  state: TimelineState;
};

/**
 * Returns a valid map coordinate or undefined.
 * Coordinates must be actual geographic coordinates.
 */
function isValidCoordinate(
  value: unknown,
): value is MapCoordinate {
  if (!value || typeof value !== "object") {
    return false;
  }

  const coordinate = value as MapCoordinate;

  return (
    typeof coordinate.latitude === "number" &&
    typeof coordinate.longitude === "number" &&
    Number.isFinite(coordinate.latitude) &&
    Number.isFinite(coordinate.longitude) &&
    coordinate.latitude >= -90 &&
    coordinate.latitude <= 90 &&
    coordinate.longitude >= -180 &&
    coordinate.longitude <= 180
  );
}

export default function CustomerOrder() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();

  const [cancel, setCancel] = useState(false);

  const o = ORDERS.find((x: any) => x.id === id);

  const job = o
    ? JOBS.find((j: any) => j.id === o.jobId)
    : undefined;

    const providerDecision = (id, boolean) => {

    }

    const jobAction = (id, string) => {

    }

  if (!o) {
    return (
      <Screen title={t("Order not found")}>
        <Alert kind="error" title={t("Order not found")}>
          {t(
            "This order could not be found. It may have been removed.",
          )}
        </Alert>
      </Screen>
    );
  }

  const js = job?.status;

  const delivered =
    js === "DELIVERED" || js === "COMPLETED";

  const hist = (status: string) =>
    o.history?.find((h: any) => h.to === status);

  // --------------------------------------------------
  // Timeline
  // --------------------------------------------------

  const steps: TimelineStep[] = [
    {
      label: t("Order placed"),
      sub: hist("PENDING_PROVIDER_ACCEPTANCE")?.at,
      state: "done",
    },
  ];

  if (o.status === "REJECTED") {
    steps.push({
      label: t("Rejected by provider"),
      sub: hist("REJECTED")?.reason,
      state: "bad",
    });
  } else if (o.status === "CANCELLED") {
    steps.push({
      label: t("Cancelled"),
      state: "bad",
    });
  } else if (o.status === "EXPIRED") {
    steps.push({
      label: t("Expired"),
      state: "bad",
    });
  } else {
    const accepted = o.status === "ACCEPTED";

    steps.push({
      label: t("Provider accepted"),
      sub: hist("ACCEPTED")?.at,
      state: accepted ? "done" : "now",
    });

    if (o.delivery) {
      const deliveryStages = [
        "OFFERED",
        "ACCEPTED",
        "PICKED_UP",
        "IN_TRANSIT",
        "DELIVERED",
        "COMPLETED",
      ];

      const idx = deliveryStages.indexOf(js ?? "");

      const stateAt = (i: number): TimelineState => {
        if (!accepted) return "todo";
        if (idx > i || (i === 4 && idx >= 4)) return "done";
        if (idx === i) return "now";
        return "todo";
      };

      steps.push(
        {
          label: t("Driver assigned"),
          state:
            stateAt(1) === "now"
              ? "done"
              : stateAt(1),
        },
        {
          label: t("Picked up"),
          state: stateAt(2),
        },
        {
          label: t("On the way"),
          state: stateAt(3),
        },
        {
          label: t("Delivered"),
          state: stateAt(4),
        },
      );

      if (accepted && idx <= 0) {
        steps[2] = {
          label: t("Finding a driver"),
          state: "now",
        };
      }
    } else {
      steps.push({
        label: t("Ready for pickup"),
        state: accepted ? "now" : "todo",
      });
    }

    steps.push({
      label: t("Receipt confirmed"),
      state: o.confirmed
        ? "done"
        : o.delivery && delivered
          ? "now"
          : "todo",
    });
  }

  // --------------------------------------------------
  // Delivery tracking
  // --------------------------------------------------

  const track =
    !!job &&
    ["ACCEPTED", "PICKED_UP", "IN_TRANSIT"].includes(
      job.status,
    );

  /*
   * IMPORTANT:
   * These are the expected geographic data fields.
   * Replace them with your actual order/job fields if
   * your store uses different names.
   *
   * All coordinates must use:
   * { latitude: number, longitude: number }
   */

  const providerLocation = isValidCoordinate(
    o.providerLocation,
  )
    ? o.providerLocation
    : undefined;

  const customerLocation = isValidCoordinate(
    o.customerLocation,
  )
    ? o.customerLocation
    : undefined;

  const transporterLocation = isValidCoordinate(
    job?.currentLocation,
  )
    ? job.currentLocation
    : undefined;

  const routeCoordinates: MapCoordinate[] = useMemo(() => {
    const coordinates = job?.routeCoordinates;

    if (!Array.isArray(coordinates)) {
      return [];
    }

    return coordinates.filter(isValidCoordinate);
  }, [job?.routeCoordinates]);

  const trackingMarkers: MapMarkerData[] = useMemo(() => {
    const markers: MapMarkerData[] = [];

    if (providerLocation) {
      markers.push({
        id: "provider",
        coordinate: providerLocation,
        title: t("Water provider"),
        description: t("Order pickup location"),
        kind: "provider",
      });
    }

    if (customerLocation) {
      markers.push({
        id: "customer",
        coordinate: customerLocation,
        title: t("Your location"),
        description: t("Delivery destination"),
        kind: "customer",
      });
    }

    if (transporterLocation) {
      markers.push({
        id: "transporter",
        coordinate: transporterLocation,
        title: t("Delivery transporter"),
        description: t("Current transporter location"),
        kind: "transporter",
      });
    }

    return markers;
  }, [
    providerLocation,
    customerLocation,
    transporterLocation,
    t,
  ]);

  const initialMapRegion = useMemo(() => {
    const coordinate =
      transporterLocation ??
      customerLocation ??
      providerLocation ??
      routeCoordinates[0];

    if (!coordinate) {
      return undefined;
    }

    return {
      ...coordinate,
      latitudeDelta: 0.025,
      longitudeDelta: 0.025,
    };
  }, [
    transporterLocation,
    customerLocation,
    providerLocation,
    routeCoordinates,
  ]);

  const hasTrackingCoordinates =
    trackingMarkers.length > 0 ||
    routeCoordinates.length >= 2;


  const handleCancel = () => {
    // cancelOrder(o.id);
    setCancel(false);
  };

  return (
    <Screen
      title={o.ref}
      sub={o.provider}
      right={<Status s={o.status} />}
    >
      {/* Order status messages */}

      {o.status === "PENDING_PROVIDER_ACCEPTANCE" && (
        <View className="mt-3">
          <Alert
            kind="warning"
            title={t("Waiting for the provider")}
          >
            {t("The provider has not responded yet.")}
          </Alert>
        </View>
      )}

      {o.status === "REJECTED" && (
        <View className="mt-3">
          <Alert
            kind="error"
            title={t("Order rejected")}
          >
            {t(
              "No payment was taken. You can choose another provider.",
            )}
          </Alert>
        </View>
      )}

      {o.status === "CANCELLED" && (
        <View className="mt-3">
          <Alert
            kind="warning"
            title={t("Order cancelled")}
          >
            {t("This order has been cancelled.")}
          </Alert>
        </View>
      )}

      {o.status === "EXPIRED" && (
        <View className="mt-3">
          <Alert
            kind="warning"
            title={t("Order expired")}
          >
            {t("This order has expired.")}
          </Alert>
        </View>
      )}

      {/* Real delivery tracking */}

      {track && (
        <Section
          title={t("Live delivery tracking")}
          className="mt-4"
        >
          <View className="overflow-hidden rounded-2xl border border-line bg-white">
            {hasTrackingCoordinates ? (
              <MapView
                height={240}
                markers={trackingMarkers}
                route={routeCoordinates}
                routeColor="#01579B"
                initialRegion={initialMapRegion}
                showControls
                showUserLocation={false}
              />
            ) : (
              <View className="min-h-[190px] items-center justify-center bg-aqua-soft px-6">
                <View className="mb-3 size-12 items-center justify-center rounded-full bg-white">
                  <Icon
                    name="MapPin"
                    size={23}
                    color="#01579B"
                  />
                </View>

                <Text className="text-center text-sm font-semibold text-ink">
                  {t("Location not available yet")}
                </Text>

                <Text className="mt-1 text-center text-xs leading-5 text-mute">
                  {t(
                    "The delivery map will appear when location information is available.",
                  )}
                </Text>
              </View>
            )}
          </View>

          {/* Map legend */}

          {hasTrackingCoordinates && (
            <View className="mt-3 flex-row flex-wrap items-center gap-x-4 gap-y-2">
              {providerLocation && (
                <View className="flex-row items-center gap-1.5">
                  <View className="size-3 rounded-full bg-leaf" />
                  <Text className="text-xs text-mute">
                    {t("Provider")}
                  </Text>
                </View>
              )}

              {transporterLocation && (
                <View className="flex-row items-center gap-1.5">
                  <View className="size-3 rounded-full bg-gold" />
                  <Text className="text-xs text-mute">
                    {t("Transporter")}
                  </Text>
                </View>
              )}

              {customerLocation && (
                <View className="flex-row items-center gap-1.5">
                  <View className="size-3 rounded-full bg-ink" />
                  <Text className="text-xs text-mute">
                    {t("Destination")}
                  </Text>
                </View>
              )}
            </View>
          )}

          {!transporterLocation && (
            <Text className="mt-2 text-xs leading-5 text-mute">
              {t(
                "The transporter's current GPS position is not available yet.",
              )}
            </Text>
          )}
        </Section>
      )}

      {/* Delivery timeline */}

      <Section
        title={t("Delivery timeline")}
        className="mt-4"
      >
        <View className="rounded-2xl border border-line bg-white p-4">
          <Timeline steps={steps} />
        </View>
      </Section>

      {/* Delivery confirmation */}

      {delivered && !o.confirmed && (
        <View className="mt-4">
          <Button
            tone="water"
            icon="PackageCheck"
            onPress={() =>
              router.push({pathname: "c.deliver", params:{ id: o.id }})
            }
          >
            {t("Confirm delivery")}
          </Button>
        </View>
      )}

      {o.status === "ACCEPTED" &&
        !o.delivery &&
        !o.confirmed && (
          <View className="mt-4">
            <Button
              tone="water"
              icon="PackageCheck"
              onPress={() =>
                router.push({pathname :"c.deliver", params :{ id: o.id }})
              }
            >
              {t("Confirm pickup")}
            </Button>
          </View>
        )}

      {/* Transaction and rating */}

      {o.confirmed && (
        <View className="mt-4 gap-2">
          <Button
            tone="water"
            icon="ReceiptText"
            onPress={() => router.push({pathname :"/(app)/(customer)/(tabs)/orders/[id]/transaction", params: { id: o.id }})}
          >
            {t("View transaction details")}
          </Button>

          {!o.rated && (
            <Button
              variant="secondary"
              icon="Star"
              onPress={() => router.push({pathname :"/(app)/(customer)/(tabs)/orders/[id]/rating", params: { id: o.id }})}
            >
              {t("Rate this order")}
            </Button>
          )}
        </View>
      )}

      {!o.confirmed && (
        <View className="mt-2">
          <Button
            variant="secondary"
            icon="ReceiptText"
            onPress={() => router.push({pathname : "/(app)/(customer)/(tabs)/orders/[id]/transaction", params: { id: o.id }})}
          >
            {t("Transaction details")}
          </Button>
        </View>
      )}

      {/* Cancel order */}

      {o.status === "PENDING_PROVIDER_ACCEPTANCE" && (
        <View className="mt-2">
          <Button
            variant="danger"
            onPress={() => setCancel(true)}
          >
            {t("Cancel order")}
          </Button>
        </View>
      )}

      {/* Prototype controls */}

      {/* <Section
        title={t("Prototype controls")}
        className="mt-5"
      >
        <View className="gap-3 rounded-2xl border border-dashed border-gold bg-gold-soft/40 p-3">
          <Text className="text-[13px] leading-5 text-mute">
            {t(
              "Simulate the other roles so you can finish this journey alone. In the full prototype, switch workspace instead.",
            )}
          </Text>

          {o.status === "PENDING_PROVIDER_ACCEPTANCE" && (
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Button
                  small
                  variant="secondary"
                  onPress={() =>
                    providerDecision(o.id, true)
                  }
                >
                  {t("Provider accepts")}
                </Button>
              </View>

              <View className="flex-1">
                <Button
                  small
                  variant="secondary"
                  onPress={() =>
                    providerDecision(
                      o.id,
                      false,
                      "Out of stock",
                    )
                  }
                >
                  {t("Provider rejects")}
                </Button>
              </View>
            </View>
          )}

          {job?.status === "OFFERED" && (
            <Button
              small
              variant="secondary"
              onPress={() =>
                jobAction(job.id, "accept")
              }
            >
              {t("Driver accepts job")}
            </Button>
          )}

          {job?.status === "ACCEPTED" && (
            <Button
              small
              variant="secondary"
              onPress={() =>
                jobAction(job.id, "pickup")
              }
            >
              {t("Driver picks up")}
            </Button>
          )}

          {job?.status === "PICKED_UP" && (
            <Button
              small
              variant="secondary"
              onPress={() =>
                jobAction(job.id, "transit")
              }
            >
              {t("Driver on the way")}
            </Button>
          )}

          {job?.status === "IN_TRANSIT" && (
            <Button
              small
              variant="secondary"
              onPress={() =>
                jobAction(job.id, "deliver")
              }
            >
              {t("Driver delivers")}
            </Button>
          )}

          {job?.status === "DELIVERED" && (
            <Text className="text-[13px] text-mute">
              {t("Delivered. Confirm above with the code")}{" "}
              <Text className="font-mono font-bold text-ink">
                {job.code}
              </Text>
            </Text>
          )}
        </View>
      </Section> */}

      {/* Cancel confirmation modal */}

      <Modal
        visible={cancel}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setCancel(false)}
      >
        <View className="flex-1 items-center justify-center bg-ink/55 px-6">
          <Pressable
            className="absolute inset-0"
            onPress={() => setCancel(false)}
            accessibilityLabel={t("Close dialog")}
            accessibilityRole="button"
          />

          <View className="w-full rounded-3xl bg-white p-5">
            <View className="mb-3 size-12 items-center justify-center rounded-full bg-bad-soft">
              <Icon
                name="Ban"
                size={22}
                color="#C62828"
              />
            </View>

            <Text className="font-head text-lg font-semibold text-ink">
              {t("Cancel this order?")}
            </Text>

            <Text className="mt-1 text-sm leading-5 text-mute">
              {t("The provider will be notified.")}
            </Text>

            <View className="mt-5 gap-2">
              <Button
                variant="danger"
                onPress={handleCancel}
              >
                {t("Yes, cancel order")}
              </Button>

              <Button
                variant="secondary"
                onPress={() => setCancel(false)}
              >
                {t("Keep order")}
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
