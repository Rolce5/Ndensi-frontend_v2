import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { ListingRow } from "@/components/ui/ListingRow";
import { SearchField } from "@/components/ui/SearchField";
import { useMemo, useState } from "react";
import { Chips } from "@/components/ui/Chips";
import { Tabs } from "@/components/ui/Tabs";
import { Alert } from "@/components/ui/Alert";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { MapView } from "@/components/map";
import { useBrowseListings } from "../hooks/useBrowseListings";
import { useWasteCategories } from "@/features/customer/waste/hooks/useWasteCategories";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { View, Text } from "react-native";

export default function Browse({ params }: any) {
  const { t } = useTranslation();
  const { status: networkStatus, isOffline } = useNetworkStatus();
  const { listings, isLoading, isError, error, refetch } = useBrowseListings();
  const { categories } = useWasteCategories();

  const [q, setQ] = useState<string>(params?.q ?? "");
  const [cat, setCat] = useState<string>(params?.cat ?? "ALL");
  const [mode, setMode] = useState("ALL");
  const [view, setView] = useState<"list" | "map">("list");
  const list = useMemo(() => {
    const search = q.trim().toLowerCase();

    return listings.filter((listing) => {
      const categoryCode =
        listing.category?.code ?? listing.category?.name ?? "";

      return (
        (cat === "ALL" || categoryCode === cat) &&
        (mode === "ALL" || listing.transactionMode === mode) &&
        (!search || listing.title?.toLowerCase().includes(search))
      );
    });
  }, [listings, q, cat, mode]);

  return (
    <Screen title={t("Browse materials")} pad={false}>
      <View className="px-4 flex gap-3 pb-3">
        <SearchField
          value={q}
          onChange={setQ}
          placeholder={t("Search materials")}
        />
        <Chips
          value={cat}
          onChange={setCat}
          options={[
            { id: "ALL", label: t("All") },
            ...categories.flatMap((category) =>
              category.code
                ? [
                    {
                      id: category.code,
                      label: t(category.name ?? category.code),
                    },
                  ]
                : [],
            ),
          ]}
        />
        <Chips
          value={mode}
          onChange={setMode}
          options={[
            { id: "ALL", label: t("Any type") },
            { id: "SALE", label: t("Sale") },
            { id: "FREE", label: t("Free") },
            { id: "COLLECTION_SERVICE", label: t("Collection service") },
          ]}
        />
        <Tabs
          value={view}
          onChange={(value) => setView(value === "map" ? "map" : "list")}
          options={[
            { id: "list", label: t("List") },
            { id: "map", label: t("Map") },
          ]}
        />
        {networkStatus === "checking" && (
          <Alert kind="info" title={t("Checking connection")}>
            {t("Your internet connection has not been confirmed yet.")}
          </Alert>
        )}
        {isOffline && (
          <Alert kind="warning" title={t("Offline")}>
            {listings.length > 0
              ? t("Showing previously loaded listings. Reconnect to refresh.")
              : t(
                  "No previously loaded listings are available. Reconnect to browse materials.",
                )}
          </Alert>
        )}
      </View>
      {isLoading && !isOffline ? (
        <View className="px-4">
          <SkeletonList />
        </View>
      ) : list.length === 0 && isError && !isOffline ? (
        <Empty
          icon="CircleAlert"
          title={t("Unable to load listings")}
          body={error instanceof Error ? error.message : t("Please try again.")}
          action={
            <Button variant="secondary" onPress={() => void refetch()}>
              {t("Try again")}
            </Button>
          }
        />
      ) : view === "map" ? (
        <View className="flex-1 mx-4">
          <MapView
            height={430}
            markers={list.flatMap((listing) => {
              const latitude = listing.location?.latitude;
              const longitude = listing.location?.longitude;

              if (
                !listing.id ||
                typeof latitude !== "number" ||
                typeof longitude !== "number"
              ) {
                return [];
              }

              return [
                {
                  id: listing.id,
                  coordinate: { latitude, longitude },
                  kind: "waste" as const,
                  title: listing.title,
                },
              ];
            })}
          />

          {list.length === 0 && (
            <View className="px-4 py-3">
              <Text className="text-sm text-mute text-center">
                {t("No listings with available map locations.")}
              </Text>
            </View>
          )}
        </View>
      ) : list.length === 0 ? (
        <Empty
          icon="SearchX"
          title={
            listings.length > 0 || q
              ? t("No matches found")
              : t("No nearby listings")
          }
          body={
            listings.length > 0
              ? t("Try a different filter or search term.")
              : isOffline
                ? t("Reconnect to load nearby listings.")
                : t("Try again when your connection is available.")
          }
          action={
            <Button
              variant="secondary"
              onPress={() => {
                setQ("");
                setCat("ALL");
                setMode("ALL");
              }}
            >
              {t("Clear filters")}
            </Button>
          }
        />
      ) : (
        <View className="px-4 pb-6">
          <View className="bg-white rounded-2xl border border-line divide-y divide-line overflow-hidden">
            {list.map((l) => (
              <ListingRow
                key={l.id}
                l={l}
                onPress={() =>
                  l.id &&
                  router.push({
                    pathname: "/(app)/(customer)/(tabs)/waste/listings/[id]",
                    params: { id: l.id },
                  })
                }
              />
            ))}
          </View>
        </View>
      )}
    </Screen>
  );
}
