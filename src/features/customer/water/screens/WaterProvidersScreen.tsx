import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chips";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { num, UNIT_EN, WT_EN } from "@/utils/utils";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { ProviderRow } from "../components/ProviderRow";
import { Offering, WaterRequest, WaterSort } from "../types/water.types";

import { Screen } from "@/components/layout/Screen";
import { MapView } from "@/components/map";
import { Checkbox } from "@/components/ui/Checkbox";
import { Tabs } from "@/components/ui/Tabs";
import { router, useLocalSearchParams } from "expo-router";
import {
  CircleSlash,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { useWaterRequest } from "../hooks/useWaterRequest";
import { useWaterRequestMatchingProviders } from "../hooks/useWaterRequestMatchingProviders";
import { priceFor } from "../utils/water.utils";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";

export default function WaterProvidersScreen() {
  const { t } = useTranslation();
  const { isOffline: offline } = useNetworkStatus();
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    request,
    isLoading: requestLoading,
    isError: requestError,
    error: requestQueryError,
    refetch: refetchRequest,
  } = useWaterRequest(id);

  const {
    providers,
    isLoading: providersLoading,
    isError: providersError,
    error: providersQueryError,
    refetch: refetchProviders,
  } = useWaterRequestMatchingProviders(id);

  const [view, setView] = useState<"list" | "map">("list");
  const [sort, setSort] = useState<WaterSort>("near");
  const [verifiedOnly, setVO] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [sel, setSel] = useState<string | null>(null);

  const req = useMemo<WaterRequest>(
    () => ({
      type: request?.waterType ?? "OTHER",
      qty: request?.quantity ?? 1,
      unit: request?.unit ?? "LITER",
      delivery: request?.deliveryRequired ?? true,
    }),
    [request],
  );
  const list = useMemo(() => {
    let r: Offering[] = providers.map((provider) => ({
      id: provider.offeringId ?? provider.id ?? "",
      provider: provider.providerDisplayName ?? "Water provider",
      providerType: "ORGANIZATION",
      waterType: req.type,
      sourceName: provider.providerDisplayName ?? "Water source",
      unit: req.unit,
      price: provider.unitPrice ?? 0,
      deliveryFee: provider.estimatedDeliveryFee ?? 0,
      available: Number.MAX_SAFE_INTEGER,
      min: 0,
      max: Number.MAX_SAFE_INTEGER,
      distanceM: provider.distanceMeters ?? 0,
      etaMin: 30,
      rating: 0,
      reviews: 0,
      verified: true,
      quality: "NOT_TESTED",
      delivery: req.delivery,
      pickup: !req.delivery,
      x: 0,
      y: 0,
    }));
    if (verifiedOnly) r = r.filter((o) => o.verified);
    const est = (o: Offering) => {
      const p = priceFor(o, req);
      return p.water + p.delivery;
    };
    return [...r].sort((a, b) =>
      sort === "near"
        ? a.distanceM - b.distanceM
        : sort === "cheap"
          ? est(a) - est(b)
          : b.rating - a.rating,
    );
  }, [providers, req, sort, verifiedOnly]);
  function toggleCompare(id: string) {
    setCompareIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, id];
    });
  }

  const chosen = list.find((o) => o.id === sel);
  const loading = requestLoading || providersLoading;

  function openOffer(offering: Offering) {
    router.push({
      pathname: "/(app)/(customer)/water/offer",
      params: {
        requestId: id,
        offeringId: offering.id,
      },
    });
  }

  function openComparison() {
    router.push({
      pathname: "/(app)/(customer)/water/compare",
      params: {
        requestId: id,
        offeringIds: compareIds.join(","),
      },
    });
  }
  return (
    <Screen
      title={t("Nearby providers")}
      sub={`${num(req.qty)} ${t(UNIT_EN[req.unit])} · ${t(WT_EN(req.type))}`}
      pad={false}
      footer={
        compareIds.length >= 2 ? (
          <Button tone="water" icon="GitCompare" onPress={openComparison}>
            {t("Compare")} ({compareIds.length})
          </Button>
        ) : undefined
      }
    >
      <View className="px-4 pt-1 pb-3 space-y-3">
        <Tabs
          tone="water"
          value={view}
          onChange={(value) => setView(value as "list" | "map")}
          options={[
            { id: "list", label: t("List") },
            { id: "map", label: t("Map") },
          ]}
        />
        <Chips
          tone="water"
          value={sort}
          onChange={(value) => setSort(value as WaterSort)}
          options={[
            { id: "near", label: t("Nearest") },
            { id: "cheap", label: t("Cheapest") },
            { id: "rated", label: t("Top rated") },
          ]}
        />
        <Checkbox
          on={verifiedOnly}
          onChange={setVO}
          label={t("Verified providers only")}
        />
        {offline && (
          <Alert kind="warning" title={t("Offline")}>
            {t(
              "Showing cached providers from your last search. Prices may have changed.",
            )}
          </Alert>
        )}
      </View>
      {loading ? (
        <View className="px-4">
          <SkeletonList n={4} />
        </View>
      ) : requestError || providersError ? (
        <Empty
          icon="CircleAlert"
          title={t("Unable to load providers")}
          body={
            requestQueryError instanceof Error
              ? requestQueryError.message
              : providersQueryError instanceof Error
                ? providersQueryError.message
                : t("Unable to load providers")
          }
          action={
            <Button
              tone="water"
              onPress={() => {
                void refetchRequest();
                void refetchProviders();
              }}
            >
              {t("Try again")}
            </Button>
          }
        />
      ) : list.length === 0 ? (
        <Empty
          icon="SearchX"
          title={t("No providers found")}
          body={t(
            "No provider matches this request. Try another water type or allow pickup.",
          )}
          action={
            <>
              <Button tone="water" onPress={() => router.back()}>
                {t("Edit request")}
              </Button>
              {verifiedOnly && (
                <View className="mt-2">
                  <Button variant="secondary" onPress={() => setVO(false)}>
                    {t("Include unverified")}
                  </Button>
                </View>
              )}
            </>
          }
        />
      ) : view === "map" ? (
        <View className="relative">
          <MapView
            height={420}
            markers={list.map((o) => ({
              id: o.id,
              coordinate: {
                latitude: o.x,
                longitude: o.y,
              },
              title: o.provider,
              description: `${o.waterType} · ${o.distanceM}m away`,
              kind: "water",
            }))}
            selected={sel ?? undefined}
            onSelect={(marker) => setSel(marker.id)}
            initialRegion={undefined}
            showControls
            showUserLocation
          />
          {chosen && (
            <View className="absolute inset-x-2 bottom-2 z-40 bg-white rounded-2xl shadow-xl">
              <ProviderRow
                o={chosen}
                est={
                  priceFor(chosen, req).water + priceFor(chosen, req).delivery
                }
                onPress={() => openOffer(chosen)}
              />
              <View className="px-4 pb-3 flex gap-2">
                <Button
                  small
                  variant="secondary"
                  onPress={() => openOffer(chosen)}
                >
                  {t("Profile")}
                </Button>
                <Button small tone="water" onPress={() => openOffer(chosen)}>
                  {t("View offer")}
                </Button>
              </View>
            </View>
          )}
        </View>
      ) : (
        <View className="px-4 pb-6">
          <View className="bg-white rounded-2xl border border-line Viewide-y Viewide-line overflow-hidden">
            {list.map((o) => {
              const p = priceFor(o, req);
              return (
                <View
                  key={o.id}
                  className={` ${!p.within ? "opacity-70" : ""}`}
                >
                  <ProviderRow
                    o={o}
                    est={p.ok ? p.water + p.delivery : undefined}
                    onPress={() => openOffer(o)}
                  />
                  <View className="px-4 pb-3 flex items-center gap-2 flex-wrap">
                    {o.quality === "EXPIRED" && (
                      <Text className="text-xs font-medium text-warn flex items-center gap-1">
                        <ShieldAlert size={13} />
                        {t("Quality test expired")}
                      </Text>
                    )}
                    {o.quality === "NOT_TESTED" && (
                      <Text className="text-xs font-medium text-mute flex items-center gap-1">
                        <ShieldQuestion size={13} />
                        {t("Quality not tested")}
                      </Text>
                    )}
                    {o.quality === "PASSED" && (
                      <Text className="text-xs font-medium text-ok flex items-center gap-1">
                        <ShieldCheck size={13} />
                        {t("Quality passed")}
                      </Text>
                    )}
                    {!p.within && (
                      <Text className="text-xs font-semibold text-bad flex items-center gap-1">
                        <CircleSlash size={13} />
                        {!p.ok
                          ? t("Unit not offered")
                          : p.qty > o.available
                            ? t("Not enough stock")
                            : t("Quantity outside limits")}
                      </Text>
                    )}
                    <View className="flex-1" />

                    <Pressable
                      onPress={() => toggleCompare(o.id)}
                      className={`rounded-lg border px-3 py-2 ${
                        compareIds.includes(o.id)
                          ? "border-aqua bg-aqua"
                          : "border-line bg-white"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          compareIds.includes(o.id) ? "text-white" : "text-mute"
                        }`}
                      >
                        {compareIds.includes(o.id) ? "Added" : "Compare"}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </Screen>
  );
}
