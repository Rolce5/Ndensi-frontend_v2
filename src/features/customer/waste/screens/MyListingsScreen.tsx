import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Fab } from "@/components/ui/Fab";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { Tabs } from "@/components/ui/Tabs";
import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { useUserWasteListings } from "../hooks/useUserWasteListings";
import { ListingRow } from "@/components/ui/ListingRow";

export default function MyListings() {
  const { t } = useTranslation();
  const [tab, setTab] = useState("open");
  const { listings, counts, isLoading, isError, error, refetch } =
    useUserWasteListings({ categoryId: undefined, mode: undefined, statusGroup: tab === "open" ? "OPEN" : tab === "paused" ? "PAUSED" : "CLOSED" });
  // const mine: Listing[] = listings.map((listing) => ({
  //   id: listing.id ?? "",
  //   title: listing.title ?? "",
  //   category: listing.category?.name ?? "",
  //   mode: listing.transactionMode ?? "FREE",
  //   qty: listing.quantity?.total ?? 0,
  //   avail: listing.quantity?.available ?? listing.quantity ?? 0,
  //   unit: listing.quantity?.unit ?? "KILOGRAM",
  //   price: listing.pricing?.unitPrice ?? 0,
  //   fee: listing.pricing?.collectionFee ?? 0,
  //   status: listing.status ?? "OPEN",
  //   location: "",
  //   condition: "",
  //   producer: "",
  //   pickupRequired: listing.pickupRequired ?? false,
  //   x: 0,
  //   y: 0,
  //   distanceKm: 0,
  //   desc: listing.description,
  //   mine: true,
  // }));
 
  return (
    <Screen title={t("My listings")} noBack>
      <Tabs
        value={tab}
        onChange={setTab}
        options={[
          { id: "open", label: t("Open tab"), count: counts.open },
          { id: "paused", label: t("Paused"), count: counts.paused },
          { id: "closed", label: t("Closed"), count: counts.closed },
        ]}
      />
      <View className="mt-4">
        {isLoading ? (
          <SkeletonList />
        ) : isError ? (
          <Empty
            icon="CircleAlert"
            title={t("Unable to load listings")}
            body={
              error instanceof Error
                ? error.message
                : t("Unable to load listings")
            }
            action={
              <Button tone="waste" onPress={() => void refetch()}>
                {t("Try again")}
              </Button>
            }
          />
        ) : listings.length === 0 ? (
          <Empty
            icon="Package"
            title={t("No listings here")}
            action={
              <Button
                onPress={() =>
                  router.push("/(app)/(customer)/(tabs)/waste/listings/create")
                }
              >
                {t("Create listing")}
              </Button>
            }
          />
        ) : (
          <View className="bg-white rounded-2xl border border-line  overflow-hidden">
            {listings.map((l, index) => (
               <View
    key={l.id}
    className={index > 0 ? "border-t border-line" : ""}
  >
              <ListingRow
                l={l}
                onPress={() =>
                  l.id &&
                  router.push({
                    pathname: "/(app)/(customer)/(tabs)/waste/listings/[id]",
                    params: { id: l.id },
                  })
                }
              />
          </View>
            ))}
          </View>
        )}
      </View>
      <Fab
        icon="Plus"
        label={t("New listing")}
        onPress={() => router.push("/(app)/(customer)/(tabs)/waste/listings/create")}
      />
    </Screen>
  );
}
