import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { MapCoordinate, MapMarkerData, MapView } from "@/components/map";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { Icon } from "@/components/ui/Icon";
import Lines from "@/components/ui/Lines";
import { List } from "@/components/ui/List";
import { ModeTag } from "@/components/ui/ModeTag";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { num, UNIT_EN } from "@/utils/utils";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useListing } from "../hooks/useListing";
import { useUpdateWasteListing } from "../hooks/useUpdateWasteListing";
import { useWasteListingRequests } from "../hooks/useWasteListingRequests";
import { WasteListingStatus, WasteTransactionMode } from "../types";
import { catIcon, catName, priceLabel } from "../utils/waste.utils";

export default function ListingDetail() {
  const { t } = useTranslation();
  const { id: routeId } = useLocalSearchParams<{
    id?: string | string[];
  }>();
  const id = Array.isArray(routeId) ? (routeId[0] ?? "") : (routeId ?? "");

  const { listing, isLoading, isError, error, refetch } = useListing(id);
  const { listingRequests } = useWasteListingRequests(id);
  const { updateListing, isLoading: isUpdating } = useUpdateWasteListing();
  const listingId = listing?.id ?? id ?? "";

  const [close, setClose] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const changeStatus = async (status: WasteListingStatus) => {
    if (!listingId) return;

    try {
      setUpdateError(null);
      await updateListing({ listingId, payload: { status } });
      if (status === "CLOSED") setClose(false);
    } catch (statusError) {
      setUpdateError(
        statusError instanceof Error
          ? statusError.message
          : t("Unable to update the listing."),
      );
    }
  };
  const pct = Math.round(
    (((listing?.quantity?.total || 0) - (listing?.quantity?.available || 0)) /
      (listing?.quantity?.total || 1)) *
      100,
  );

  const coordinate: MapCoordinate = {
    latitude: listing?.location?.latitude ?? 0,
    longitude: listing?.location?.longitude ?? 0,
  };

  const markers: MapMarkerData[] = [
    {
      id: listing?.id ?? "",
      coordinate,
      title: listing?.title,
      description: [
        listing?.location?.city,
        listing?.location?.country,
      ]
        .filter(Boolean)
        .join(", "),
      kind: "collection",
    },
  ];

  if (isLoading) {
    return (
      <Screen title={t("Listing details")}>
        <SkeletonList n={5} />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen title={t("Listing details")}>
        <Alert kind="error" title={t("Unable to load listing")}>
          {error instanceof Error ? error.message : t("Try again in a moment.")}
        </Alert>
        <View className="mt-3">
          <Button variant="secondary" onPress={() => void refetch()}>
            {t("Try again")}
          </Button>
        </View>
      </Screen>
    );
  }

  if (!listing) {
    return (
      <Screen title={t("Listing details")}>
        <Empty
          icon="Package"
          title={t("Listing not found")}
          body={t("This listing may have been removed or is unavailable.")}
        />
      </Screen>
    );
  }

  return (
    <Screen
      title={t("Listing details")}
      right={<Status s={listing.status as WasteListingStatus} />}
    >
      <View className="flex-row items-start gap-3">
        <View className="size-14 rounded-2xl bg-leaf-soft text-leaf justify-center items-center">
          <Icon name={catIcon(listing.category?.name ?? "")} size={26} />
        </View>
        <View>
          <Text className="font-head font-semibold text-xl leading-6">
            {listing.title}
          </Text>
          <Text className="text-sm text-mute mt-1">
            {t(catName(listing.category?.name ?? ""))}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-2 mt-3">
        <ModeTag m={listing.transactionMode as WasteTransactionMode} />
      </View>
      <View className="bg-white rounded-2xl border border-line p-4 mt-4">
        <Lines
          rows={[
            [
              t("Total quantity"),
              `${num(listing.quantity?.total ?? 0)} ${t(UNIT_EN[listing.quantity?.unit ?? "KILOGRAM"])}`,
            ],
            [
              t("Still available"),
              `${num(listing.quantity?.available ?? 0)} ${t(UNIT_EN[listing.quantity?.unit ?? "KILOGRAM"])}`,
            ],
            [t("Price"), priceLabel(listing, t)],
            [t("Pickup required"), listing.pickupRequired ? t("Yes") : t("No")],
          ]}
        />
        {pct > 0 && (
          <View className="mt-2 h-2 bg-line rounded-full overflow-hidden">
            <View className="h-full bg-leaf" style={{ width: pct + "%" }} />
          </View>
        )}
      </View>
      {listing.description && (
        <Text className="text-sm text-mute mt-3">{listing.description}</Text>
      )}
      <Section title={t("Pickup location")}>
        <View className="rounded-2xl overflow-hidden border border-line">
          <MapView
            height={220}
            markers={markers}
            initialRegion={{
              ...coordinate,
              // set the map’s initial zoom level Smaller values show a closer area; larger values show more of the surroundings.
              latitudeDelta: 2,
              longitudeDelta: 2,
            }}
            showControls
            showUserLocation
          />
        </View>
      </Section>
      <Section title={t("Requests")}>
        {listingRequests.length === 0 ? (
          <View className="bg-white rounded-2xl border border-line">
            <Empty icon="Inbox" title={t("No incoming requests")} />
          </View>
        ) : (
          <List>
            {listingRequests.map((r, index) => (
              <Row
                key={r.id ?? `${listingId}-${index}`}
                icon="Inbox"
                title={r.requester?.displayName ?? t("Unknown requester")}
                sub={`${r.quantity?.amount ?? 0} ${t(UNIT_EN[r.quantity?.unit ?? "KILOGRAM"])}`}
                trailing={<Status s={r.status ?? "UNKNOWN"} />}
                onPress={
                  r.id
                    ? () => {
                        const requestId = r.id;
                        if (!requestId) return;

                        router.push({
                          pathname:
                            "/(app)/(customer)/(tabs)/waste/listings/[listingId]/request/[requestId]",
                          params: { listingId, requestId },
                        });
                      }
                    : undefined
                }
                // chevron={false}
              />
            ))}
          </List>
        )}
      </Section>
      {/* {l.mine && ( */}
      {updateError && (
        <View className="mt-4">
          <Alert kind="error" title={t("Unable to update the listing")}>
            {updateError}
          </Alert>
        </View>
      )}
      <View className="mt-5 flex gap-2">
        {(listing.status === "OPEN" ||
          listing.status === "PARTIALLY_FULFILLED" ||
          listing.status === "PAUSED") && (
          <Button
            variant="secondary"
            icon="Pencil"
            onPress={() =>
              router.push({
                pathname: "/(app)/(customer)/(tabs)/waste/listings/create",
                params: { id: listing.id ?? id },
              })
            }
          >
            {t("Edit listing")}
          </Button>
        )}

        {listing.status === "OPEN" ||
        listing.status === "PARTIALLY_FULFILLED" ? (
          <Button
            variant="secondary"
            icon="Pause"
            loading={isUpdating}
            onPress={() => void changeStatus("PAUSED")}
          >
            {t("Pause listing")}
          </Button>
        ) : listing.status === "PAUSED" ? (
          <Button
            icon="Play"
            loading={isUpdating}
            onPress={() => void changeStatus("OPEN")}
          >
            {t("Resume listing")}
          </Button>
        ) : null}
        {listing.status !== "CLOSED" && listing.status !== "FULFILLED" && (
          <Button
            variant="danger"
            tone="waste"
            icon="Lock"
            onPress={() => setClose(true)}
          >
            {t("Close listing")}
          </Button>
        )}
      </View>
      {/* )} */}
      {/* {!l.mine &&
        (role === "RECYCLER" || role === "PROCESSOR") &&
        l.status === "OPEN" && (
          <View className="mt-5">
            <Button
              icon="HandHeart"
              onPress={() => router.push("r.apply", { id: l.id })}
            >
              {t("Request material")}
            </Button>
          </View>
        )} */}
      <Dialog
        open={close}
        danger
        icon="Lock"
        title={t("Close this listing?")}
        body={t("It will no longer receive requests.")}
        confirm={t("Close listing")}
        onCancel={() => setClose(false)}
        onConfirm={() => void changeStatus("CLOSED")}
      />
    </Screen>
  );
}
