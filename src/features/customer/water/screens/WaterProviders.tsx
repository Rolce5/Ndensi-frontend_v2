import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";


import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Icon } from "@/components/ui/Icon";
import { Alert } from "@/components/ui/Alert";

import ProviderRow from "../components/ProviderRow";
import {
  dist,
  fmt,
  num,
  priceFor,
  UNIT_EN,
  WT_EN,
} from "../utils/water.utils";
import type {
  Offering,
  WaterRequest,
  WaterSort,
} from "../types/water.types";
import { OFFERINGS } from "../data";

type RouteParams = {
  request?: string;
};

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full border px-4 py-2.5 ${
        active
          ? "border-aqua bg-aqua-soft"
          : "border-line bg-white"
      }`}
    >
      <Text
        className={`text-xs font-semibold ${
          active ? "text-aqua-deep" : "text-mute"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default function WaterProviders() {
  const router = useRouter();

  const params = useLocalSearchParams<RouteParams>();

  const request: WaterRequest = params.request
    ? JSON.parse(params.request)
    : {
        type: "BOREHOLE",
        qty: 5,
        unit: "JERRICAN",
        delivery: true,
      };

  const [sort, setSort] = useState<WaterSort>("near");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [view, setView] = useState<"list" | "map">("list");

  const providers = useMemo(() => {
    let result = OFFERINGS.filter((offering) => {
      const typeMatches =
        request.type === "OTHER" ||
        offering.waterType === request.type;

      const fulfilmentMatches = request.delivery
        ? offering.delivery
        : offering.pickup;

      return typeMatches && fulfilmentMatches;
    });

    if (verifiedOnly) {
      result = result.filter((item) => item.verified);
    }

    return [...result].sort((a, b) => {
      if (sort === "near") {
        return a.distanceM - b.distanceM;
      }

      if (sort === "cheap") {
        return (
          getComparablePrice(a, request) -
          getComparablePrice(b, request)
        );
      }

      return b.rating - a.rating;
    });
  }, [request, sort, verifiedOnly]);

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

  function openOffer(offering: Offering) {
    router.push({
      pathname: "/(app)/(customer)/water/offer",
      params: {
        data: JSON.stringify({
          offering,
          request,
        }),
      },
    });
  }

  function openComparison() {
    router.push({
      pathname: "/(app)/(customer)/water/compare",
      params: {
        data: JSON.stringify({
          ids: compareIds,
          request,
        }),
      },
    });
  }

  function openProvider(offering: Offering) {
    router.push({
      pathname: "/(app)/(customer)/water/providers",
      params: {
        data: JSON.stringify({
          offering,
          request,
        }),
      },
    });
  }

  return (
    <Screen
      title="Nearby providers"
      sub={`${num(request.qty)} ${UNIT_EN[request.unit]} · ${WT_EN(request.type)}`}
      footer={
        compareIds.length >= 2 ? (
          <Button
            tone="water"
            onPress={openComparison}
            icon="GitCompare"
          >
            Compare ({compareIds.length})
          </Button>
        ) : undefined
      }
    >
      <View className="gap-4">
        {/* View selector */}
        <View className="flex-row rounded-xl bg-aqua-soft p-1">
          {(["list", "map"] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setView(item)}
              className={`flex-1 items-center rounded-lg py-2.5 ${
                view === item ? "bg-white" : ""
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  view === item ? "text-aqua-deep" : "text-mute"
                }`}
              >
                {item === "list" ? "List" : "Map"}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Sorting */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          <FilterChip
            label="Nearest"
            active={sort === "near"}
            onPress={() => setSort("near")}
          />
          <FilterChip
            label="Cheapest"
            active={sort === "cheap"}
            onPress={() => setSort("cheap")}
          />
          <FilterChip
            label="Top rated"
            active={sort === "rated"}
            onPress={() => setSort("rated")}
          />
        </ScrollView>

        <Checkbox
          on={verifiedOnly}
          onChange={setVerifiedOnly}
          label="Verified providers only"
        />

        {providers.length === 0 ? (
          <View className="items-center rounded-2xl border border-line bg-white px-5 py-10">
            <Icon name="SearchX" size={34} color="#5B6B62" />

            <Text className="mt-3 font-heading text-base font-semibold text-ink">
              No providers found
            </Text>

            <Text className="mt-1 text-center text-sm text-mute">
              No provider matches this request. Try another water type
              or allow another fulfilment method.
            </Text>

            {verifiedOnly && (
              <Button
                variant="secondary"
                onPress={() => setVerifiedOnly(false)}
                small
              >
                Include unverified providers
              </Button>
            )}
          </View>
        ) : view === "map" ? (
          <View className="overflow-hidden rounded-2xl border border-line bg-white">
            <View className="h-64 items-center justify-center bg-aqua-soft px-6">
              <Icon name="MapPinned" size={36} color="#0E6BA8" />
              <Text className="mt-3 font-semibold text-ink">
                Provider map
              </Text>
              <Text className="mt-1 text-center text-xs text-mute">
                Connect your MapView component here to display provider
                locations and the customer's selected location.
              </Text>
            </View>

            <View className="border-t border-line p-3">
              {providers.map((offering) => (
                <Pressable
                  key={offering.id}
                  onPress={() => openProvider(offering)}
                  className="flex-row items-center justify-between border-b border-line py-3 last:border-b-0"
                >
                  <View className="flex-1">
                    <Text className="font-semibold text-ink">
                      {offering.provider}
                    </Text>
                    <Text className="mt-1 text-xs text-mute">
                      {dist(offering.distanceM)} away
                    </Text>
                  </View>

                  <Text className="text-xs font-semibold text-aqua">
                    Profile
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View className="overflow-hidden rounded-2xl border border-line bg-white">
            {providers.map((offering, index) => {
              const price = priceFor(offering, request);
              const selected = compareIds.includes(offering.id);

              return (
                <View
                  key={offering.id}
                  className={`border-b border-line ${
                    index === providers.length - 1
                      ? "border-b-0"
                      : ""
                  }`}
                >
                  <ProviderRow
                    offering={offering}
                    estimatedTotal={
                      price.ok
                        ? price.water + price.delivery
                        : undefined
                    }
                    onPress={() => openOffer(offering)}
                  />

                  <View className="flex-row flex-wrap items-center gap-2 px-4 pb-3">
                    <View className="flex-1 flex-row items-center gap-1">
                      <Icon
                        name={
                          offering.quality === "PASSED"
                            ? "ShieldCheck"
                            : offering.quality === "EXPIRED"
                              ? "ShieldAlert"
                              : "ShieldQuestion"
                        }
                        size={14}
                        color={
                          offering.quality === "PASSED"
                            ? "#1B7A43"
                            : offering.quality === "EXPIRED"
                              ? "#A96A05"
                              : "#5B6B62"
                        }
                      />

                      <Text
                        className="text-[11px] font-medium"
                        style={{
                          color:
                            offering.quality === "PASSED"
                              ? "#1B7A43"
                              : offering.quality === "EXPIRED"
                                ? "#A96A05"
                                : "#5B6B62",
                        }}
                      >
                        {offering.quality === "PASSED"
                          ? "Quality passed"
                          : offering.quality === "EXPIRED"
                            ? "Quality test expired"
                            : "Quality not tested"}
                      </Text>
                    </View>

                    {!price.within && (
                      <Text className="text-[10px] font-semibold text-bad">
                        {!price.ok
                          ? "Unit or fulfilment unavailable"
                          : price.qty > offering.available
                            ? "Not enough stock"
                            : "Quantity outside limits"}
                      </Text>
                    )}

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
        )}

        {compareIds.length === 3 && (
          <Alert kind="info" title="Comparison limit reached">
            You can compare a maximum of three providers at a time.
          </Alert>
        )}
      </View>
    </Screen>
  );
}

function getComparablePrice(
  offering: Offering,
  request: WaterRequest,
) {
  const price = priceFor(offering, request);

  if (!price.ok) return Number.MAX_SAFE_INTEGER;

  return price.water + price.delivery;
}
