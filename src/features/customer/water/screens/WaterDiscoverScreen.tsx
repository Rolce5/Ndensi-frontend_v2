import { useMemo, useState } from "react";
import {
  View,
} from "react-native";


import { useRouter } from "expo-router";

// import { OFFERINGS, WATER_TYPES } from "@/data";


import { ProviderRow } from "../components/ProviderRow";

import { SearchField } from "@/components/ui/SearchField";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Offering } from "../types/water.types";
import { WorkspaceBar } from "@/features/workspace";
import { WaterTypeCard } from "../components/WaterTypeCard";
import { useTranslation } from "react-i18next";
import { MapLocationPicker, MapCoordinate } from "@/components/map";
import { WATER_TYPES } from "@/constants/data";
import { OFFERINGS } from "../data";

interface WaterType {
  id: string;
  en: string;
}

export function WaterDiscoverScreen() {
  const router = useRouter();

  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [selectedProviderId, setSelectedProviderId] =
    useState<string | null>(null);
     const [location, setLocation] =
    useState<MapCoordinate | null>(null);


  /**
   * Filter water types based on the search query.
   */
  const filteredWaterTypes = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return WATER_TYPES;
    }

    return WATER_TYPES.filter((waterType: WaterType) =>
      t(waterType.en).toLowerCase().includes(query)
    );
  }, [search, t]);

  /**
   * Find the currently selected provider.
   */
  const selectedProvider = useMemo(() => {
    if (!selectedProviderId) {
      return undefined;
    }

    return OFFERINGS.find(
      (offering: Offering) => offering.id === selectedProviderId
    );
  }, [selectedProviderId]);

  /**
   * Convert provider offerings into map markers.
   */
//   const markers = useMemo<MapMarker[]>(
//     () =>
//       OFFERINGS.map((offering: Offering) => ({
//         id: offering.id,
//         x: offering.x,
//         y: offering.y,
//         kind: "water",
//         label: offering.provider,
//       })),
//     []
//   );

  /**
   * Navigate to the provider profile.
   */
  const handleProviderPress = () => {
    if (!selectedProvider) {
      return;
    }

    router.push({
      pathname: "/(app)/(customer)/water/providers",
      params: {
        offeringId: selectedProvider.id,
      },
    });
  };

  /**
   * Navigate to the water request screen.
   */
  const handleWaterTypePress = (typeId: string) => {
    router.push({
      pathname: "/(app)/(customer)/water/request",
      params: {
        type: typeId,
      },
    });
  };

  return (
    <Screen title={null} >
          {/* Header */}
          <WorkspaceBar
            title={t("Discover water")}
            sub={t("Providers near Tamdja, Bafoussam")}
          />

          {/* Search */}
          <View className="mt-4">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder={t("Search water type")}
            />
          </View>

          {/* Provider map */}
          <View className="mt-4 overflow-hidden rounded-2xl border border-line">
            {/* <MapView
              height={250}
              markers={markers}
              selected={selectedProviderId}
              onSelect={setSelectedProviderId}
            /> */}

              <MapLocationPicker
      title="Where should we deliver your water?"
      description="Select your delivery location on the map."
      value={location}
      onChange={setLocation}
      height={320}
    />

            {/* Selected provider preview */}
            {selectedProvider && (
              <View className="absolute bottom-2 left-2 right-2 rounded-xl bg-white shadow-lg">
                <ProviderRow
                  offering={selectedProvider}
                  onPress={handleProviderPress}
                />
              </View>
            )}
          </View>

          {/* Water types */}
          <Section title={t("Choose a water type")}>
            {filteredWaterTypes.length === 0 ? (
            //   <Empty
            //     icon="SearchX"
            //     title={t("No results")}
            //     body={t("Try another water type.")}
            //   />
            <></>
            ) : (
              <View className="gap-2">
                {filteredWaterTypes.map((waterType: WaterType) => {
                  const offeringsCount = OFFERINGS.filter(
                    (offering: Offering) =>
                      offering.waterType === waterType.id
                  ).length;

                  return (
                    <WaterTypeCard
                      key={waterType.id}
                      waterType={waterType}
                      offeringsCount={offeringsCount}
                      onPress={() =>
                        handleWaterTypePress(waterType.id)
                      }
                    />
                  );
                })}
              </View>
            )}
          </Section>
    </Screen>
  );
}

export default WaterDiscoverScreen;