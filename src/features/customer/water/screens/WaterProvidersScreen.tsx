import { convertQty, num, UNIT_EN, WT_EN } from "@/utils/utils";
import { useMemo, useState } from "react";
import { OFFERINGS } from "../data";
import { Offering, WaterSort } from "../types/water.types";
import { Button } from "@/components/ui/Button";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { ProviderRow } from "../components/ProviderRow";
import { Alert } from "@/components/ui/Alert";
import Chips from "@/components/ui/Chips";
import { View, Text, Pressable } from "react-native";

import { Checkbox } from "@/components/ui/Checkbox";
import {
  CircleSlash,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from "lucide-react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Screen } from "@/components/layout/Screen";
import Tabs from "@/components/ui/Tabs";
import { MapView } from "@/components/map";
import { priceFor } from "../utils/water.utils";
import { useFakeLoad } from "@/hooks/useFakeLoad";
import { useWaterRequestMatchingProviders } from "../hooks/useWaterRequestMatchingProviders";
import { useWaterRequest } from "../hooks/useWaterRequest";

export default function WaterProvidersScreen() {
  const { t } = useTranslation();
  const offline = true;
    const { id } = useLocalSearchParams<{ id: string }>();

      const {
    request,
    isLoading: requestLoading,
    isError: requestError,
    refetch: refetchRequest,
  } = useWaterRequest(id);

  // const {
  //   providers,
  //   isLoading: providersLoading,
  //   isError: providersError,
  //   refetch: refetchProviders,
  //   isEmpty,
  // } = useWaterRequestMatchingProviders

  const [view, setView] = useState<"list" | "map">("list");
  const [sort, setSort] = useState<WaterSort>("near");

  const [verifiedOnly, setVO] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const [sel, setSel] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

 (id);
  const loading = useFakeLoad(1100, retry);
  const list = useMemo(() => {
    // let r = OFFERINGS.filter(
    //   (o) =>
    //     (req.type === "OTHER" ||
    //       o.waterType === req.type ||
    //       (req.type === "TAP" && false)) &&
    //     (!req.delivery || o.delivery) &&
    //     (req.delivery || o.pickup),
    // );
    let r = OFFERINGS;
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
  }, [req, sort, verifiedOnly]);
  const toggle = (id: string) =>
    setCmp((c) =>
      c.includes(id)
        ? c.filter((x) => x !== id)
        : c.length < 3
          ? [...c, id]
          : c,
    );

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
  return (
    <Screen
      title={t("Nearby providers")}
      // sub={`${num(req.qty)} ${t(UNIT_EN[req.unit])} · ${t(WT_EN(req.type))}`}
      pad={false}
      footer={
        compareIds.length >= 2 ? (
          <Button
            tone="water"
            icon="GitCompare"
             onPress={() =>
        router.push("/(app)/(customer)/water/compare", {
          req,
          ids: compareIds,
        })
      }
          >
            {t("Compare")} ({compareIds.length})
          </Button>
        ) : undefined
      }
    >
      <View className="px-4 pt-1 pb-3 space-y-3">
        <Tabs
          tone="water"
          value={view}
          onChange={setView}
          options={[
            { id: "list", label: t("List") },
            { id: "map", label: t("Map") },
          ]}
        />
        <Chips
          tone="water"
          value={sort}
          onChange={setSort}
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
            // initialRegion={
            //   req.loc
            //     ? {
            //         latitude: req.loc.latitude,
            //         longitude: req.loc.longitude,
            //         latitudeDelta: 0.04,
            //         longitudeDelta: 0.04,
            //       }
            //     : undefined
            // }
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
                onPress={() => router.push("water.offer", { req, o: chosen })}
              />
              <View className="px-4 pb-3 flex gap-2">
                <Button
                  small
                  variant="secondary"
                  onPress={() =>
                    router.push("water.provider", { o: chosen, req })
                  }
                >
                  {t("Profile")}
                </Button>
                <Button
                  small
                  tone="water"
                  onPress={() => router.push("water.offer", { req, o: chosen })}
                >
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
                <View key={o.id} className={` ${!p.within ? "opacity-70" : ""}`}>
                  <ProviderRow
                    o={o}
                    est={p.ok ? p.water + p.delivery : undefined}
                    onPress={() => router.push("water.offer", { req, o })}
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
                      onPress={() => toggleCompare(offering.id)}
                      className={`rounded-lg border px-3 py-2 ${
                        selected
                          ? "border-aqua bg-aqua"
                          : "border-line bg-white"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          selected ? "text-white" : "text-mute"
                        }`}
                      >
                        {selected ? "Added" : "Compare"}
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
