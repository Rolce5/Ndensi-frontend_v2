
import React, { useMemo, useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import AppBottomSheet, {
  type BottomSheetRef,
} from "@/components/sheet/AppBottomSheet";

import { MapLocationPicker } from "@/components/map";
import { Icon } from "@/components/ui/Icon";
import { Field } from "@/components/ui/Field";

import type { MapCoordinate } from "@/components/map";
import type { LocationSelection } from "../types/location.types";

import {
  cancelLocationPicker,
  completeLocationPicker,
  getInitialLocation,
} from "../utils/locationPickerBridge";

import { cn } from "@/utils/cn";
import { FlowLoader } from "@/components/ui/FlowLoader";

type LocationState = "ok" | "loading" | "denied" | "offline";

type SearchPlace = {
  id: string;
  name: string;
  locality: string;
  latitude: number;
  longitude: number;
};

type SavedLocation = {
  id: string;
  label: string;
  location: LocationSelection;
};

const SEARCH_PLACES: SearchPlace[] = [
  // Add your actual searchable places here.
  // Example:
  // {
  //   id: "place-1",
  //   name: "Tamdja",
  //   locality: "Tamdja, Bafoussam",
  //   latitude: 5.4781,
  //   longitude: 10.4178,
  // },
];

const SAVED_LOCATIONS: SavedLocation[] = [
   { id: 'loc1', label: 'Home', location : { label: 'Home', locality: 'Tamdja, Bafoussam', landmark: 'Opposite the pharmacy', latitude: 5.4737, longitude: 10.4179 }},
  { id: 'loc2', label: 'Shop', location : { label: 'Home', locality: 'Marché A, Bafoussam', landmark: 'Next to the bus stop', latitude: 5.4781, longitude: 10.4212 }},
  { id: 'loc3', label: 'Family house', location : {label: 'Home', locality: 'Banengo, Bafoussam', latitude: 5.4655, longitude: 10.4098 }},
];

export default function LocationPickerScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const sheetRef = useRef<BottomSheetRef>(null);

  const initialLocation = getInitialLocation();

  const [selected, setSelected] = useState<LocationSelection | null>(
    initialLocation
  );

  const [query, setQuery] = useState("");

  const [locationState, setLocationState] =
    useState<LocationState>("ok");

  const [manual, setManual] = useState({
    label: "",
    locality: "",
    landmark: "",
  });

  const [manualError, setManualError] = useState("");
  const [locationError, setLocationError] = useState("");

  const results = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return SEARCH_PLACES.filter(
      (place) =>
        place.name.toLowerCase().includes(search) ||
        place.locality.toLowerCase().includes(search)
    );
  }, [query]);

  const selectSearchResult = (place: SearchPlace) => {
    setSelected({
      latitude: place.latitude,
      longitude: place.longitude,
      label: place.name,
      locality: place.locality,
    });

    setQuery("");
    setLocationError("");
  };

  const handleMapChange = (coordinate: MapCoordinate) => {
    setSelected({
      ...coordinate,
      label: t("Dropped pin"),
      locality: selected?.locality ?? "",
    });

    setLocationError("");
  };

  const selectSavedLocation = (location: LocationSelection) => {
    setSelected(location);
    setLocationError("");
  };

  const locateMe = async () => {
    setLocationState("loading");

    try {
      // Add your Expo Location implementation here.
      // On success, update selected with the device coordinates.
      //
      // Example:
      // const position = await Location.getCurrentPositionAsync({});
      // setSelected({
      //   latitude: position.coords.latitude,
      //   longitude: position.coords.longitude,
      //   label: t("Current location"),
      //   locality: "",
      // });

      setLocationState("ok");
    } catch {
      setLocationState("denied");
    }
  };

  const openManualSheet = () => {
    setManual({
      label: selected?.label ?? "",
      locality: selected?.locality ?? "",
      landmark: selected?.landmark ?? "",
    });

    setManualError("");
    sheetRef.current?.present();
  };

  const confirmLocation = (location: LocationSelection) => {
    completeLocationPicker(location);
    router.back();
  };

  const handleConfirm = () => {
    if (!selected) {
      setLocationError(t("Please select a location on the map"));
      return;
    }

    confirmLocation(selected);
  };

  const handleManualConfirm = () => {
    if (!manual.locality.trim()) {
      setManualError(t("Neighbourhood or street is required"));
      return;
    }

    if (!selected) {
      setManualError(
        t("Please select a point on the map first")
      );
      return;
    }

    const location: LocationSelection = {
      ...selected,
      label: manual.label.trim() || t("Manual address"),
      locality: manual.locality.trim(),
      landmark: manual.landmark.trim(),
    };

    setSelected(location);
    sheetRef.current?.dismiss();
  };

  const handleBack = () => {
    cancelLocationPicker();
    router.back();
  };

  return (
    <View className="flex-1 bg-background">

      {/* Header */}
      <View className="h-14 flex-row items-center gap-3 border-b border-line bg-white px-4">
        <Pressable
          onPress={handleBack}
          className="h-10 w-10 items-center justify-center rounded-full"
          accessibilityRole="button"
          accessibilityLabel={t("Go back")}
        >
          <Icon name="ArrowLeft" size={21} color="#263238" />
        </Pressable>

        <Text className="text-lg font-semibold text-ink">
          {t("Select location")}
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* Map and search overlay */}
        <View className="relative">

          <MapLocationPicker
            title=""
            description=""
            value={selected}
            onChange={handleMapChange}
            height={340}
          />

          {/* Search bar positioned on the map */}
          <View className="absolute left-3 right-16 top-20 z-30">

            <View className="min-h-12 flex-row items-center gap-2 rounded-xl border border-line bg-white px-3 shadow-sm">

              <Icon
                name="Search"
                size={19}
                color="#849188"
              />

              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t("Search a place")}
                placeholderTextColor="#849188"
                autoCorrect={false}
                returnKeyType="search"
                className="flex-1 py-3 text-[15px] text-ink"
              />

              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery("")}
                  className="h-8 w-8 items-center justify-center"
                >
                  <Icon name="X" size={17} color="#849188" />
                </Pressable>
              )}
            </View>

            {/* Search suggestions */}
            {query.trim().length > 0 && (
              <View className="mt-1 overflow-hidden rounded-xl border border-line bg-white shadow-md">

                {results.length > 0 ? (
                  results.map((place, index) => (
                    <Pressable
                      key={place.id}
                      onPress={() => selectSearchResult(place)}
                      className={cn(
                        "min-h-12 flex-row items-center gap-2 px-4",
                        index !== results.length - 1 &&
                          "border-b border-line"
                      )}
                    >
                      <Icon
                        name="MapPin"
                        size={17}
                        color="#849188"
                      />

                      <View className="flex-1 py-2">
                        <Text className="text-[15px] font-medium text-ink">
                          {place.name}
                        </Text>

                        <Text className="text-xs text-mute">
                          {place.locality}
                        </Text>
                      </View>
                    </Pressable>
                  ))
                ) : (
                  <Text className="px-4 py-3 text-sm text-mute">
                    {t(
                      "No place found. Try another name or enter the address manually."
                    )}
                  </Text>
                )}

              </View>
            )}

          </View>

          {/* Locate me control */}
          <Pressable
            onPress={locateMe}
            disabled={locationState === "loading"}
            accessibilityRole="button"
            accessibilityLabel={t("Use my current location")}
            className="absolute right-3 top-3 z-20 h-11 w-11 items-center justify-center rounded-xl border border-line bg-white shadow-sm"
          >
            {locationState === "loading" ? (
              <FlowLoader />
            ) : (
              <Icon
                name="LocateFixed"
                size={20}
                color="#0e6ba8"
              />
            )}
          </Pressable>

        </View>

        {/* Location details */}
        <View className="px-4 pt-3">

          <Text className="text-xs text-mute">
            {t("Drag the pin or tap the map")}
          </Text>

          <View className="mt-1 flex-row items-start gap-3">

            <Icon
              name="MapPin"
              size={21}
              color="#0e6ba8"
            />

            <View className="flex-1">

              <Text className="font-semibold text-ink">
                {selected?.locality ||
                  selected?.label ||
                  t("No location selected")}
              </Text>

              {selected ? (
                <Text className="mt-0.5 text-[13px] text-mute">
                  {selected.latitude.toFixed(5)},{" "}
                  {selected.longitude.toFixed(5)}
                  {" · "}
                  <Text className="text-warn">
                    {t("Coordinates")}
                  </Text>
                </Text>
              ) : (
                <Text className="mt-0.5 text-[13px] text-mute">
                  {t("Choose a point on the map")}
                </Text>
              )}

            </View>

          </View>

          {locationState === "denied" && (
            <Text className="mt-2 text-sm text-bad">
              {t("Location permission denied. You can still select a location on the map.")}
            </Text>
          )}

          {locationState === "offline" && (
            <Text className="mt-2 text-sm text-warn">
              {t("You are offline. Some location features may be unavailable.")}
            </Text>
          )}

          {locationError ? (
            <Text className="mt-2 text-[13px] text-bad">
              {locationError}
            </Text>
          ) : null}

          {/* Saved locations */}
          <Text className="mb-2 mt-4 text-sm font-semibold text-ink">
            {t("Saved locations")}
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              paddingBottom: 8,
            }}
          >
            {SAVED_LOCATIONS.map((saved) => {
              const active =
                selected?.latitude === saved.location.latitude &&
                selected?.longitude === saved.location.longitude;

              return (
                <Pressable
                  key={saved.id}
                  onPress={() =>
                    selectSavedLocation(saved.location)
                  }
                  className={cn(
                    "min-h-11 flex-row items-center gap-1.5 rounded-full border px-3",
                    active
                      ? "border-[#0E6BA8] bg-[#E8F5E9]"
                      : "border-line bg-white"
                  )}
                >
                  <Icon
                    name="Bookmark"
                    size={14}
                    color={active ? "#0e6ba8" : "#849188"}
                  />

                  <Text
                    className={cn(
                      "text-sm font-medium",
                      active ? "text-[#0E6BA8]" : "text-ink"
                    )}
                  >
                    {t(saved.label === "Home" ? "My home" : saved.label)}
                  </Text>
                </Pressable>
              );
            })}

            {SAVED_LOCATIONS.length === 0 && (
              <Text className="py-2 text-xs text-mute">
                {t("No saved locations yet")}
              </Text>
            )}
          </ScrollView>

        </View>

      </ScrollView>

      {/* Footer */}
      <View className="border-t border-line bg-white px-4 pb-6 pt-3">

        <Pressable
          onPress={handleConfirm}
          disabled={!selected}
          className={cn(
            "min-h-12 flex-row items-center justify-center gap-2 rounded-xl bg-[#01579B] px-4",
            !selected && "opacity-40"
          )}
        >
          <Icon name="Check" size={18} color="#FFFFFF" />

          <Text className="text-[15px] font-semibold text-white">
            {t("Confirm location")}
          </Text>
        </Pressable>

        <Pressable
          onPress={openManualSheet}
          className="mt-2 min-h-11 flex-row items-center justify-center gap-2"
        >
          <Icon name="Keyboard" size={17} color="#01579B" />

          <Text className="text-sm font-semibold text-[#01579B]">
            {t("Enter address manually")}
          </Text>
        </Pressable>

      </View>

      {/* Manual address bottom sheet */}
      <AppBottomSheet
        ref={sheetRef}
        title={t("Enter address manually")}
        snapPoints={["55%", "85%"]}
      >
        <View className="flex-1">

          <Field
            label={t("Label")}
            value={manual.label}
            onChange={(value) =>
              setManual((previous) => ({
                ...previous,
                label: value,
              }))
            }
            placeholder={t("Home, shop...")}
            autoCapitalize="words"
          />

          <Field
            label={t("Neighbourhood or street")}
            value={manual.locality}
            onChange={(value) => {
              setManual((previous) => ({
                ...previous,
                locality: value,
              }));

              setManualError("");
            }}
            placeholder={t("Enter neighbourhood or street")}
            error={manualError}
            required
            autoCapitalize="words"
          />

          <Field
            label={t("Landmark")}
            value={manual.landmark}
            onChange={(value) =>
              setManual((previous) => ({
                ...previous,
                landmark: value,
              }))
            }
            placeholder={t("Next to the pharmacy")}
            autoCapitalize="sentences"
          />

          <Pressable
            onPress={handleManualConfirm}
            className="mt-2 min-h-12 flex-row items-center justify-center gap-2 rounded-xl bg-[#01579B] px-4"
          >
            <Icon name="Check" size={18} color="#FFFFFF" />

            <Text className="text-[15px] font-semibold text-white">
              {t("Use this address")}
            </Text>
          </Pressable>

        </View>
      </AppBottomSheet>

    </View>
  );
}
