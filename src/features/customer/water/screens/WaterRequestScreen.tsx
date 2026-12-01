import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import { Screen } from "@/components/layout/Screen";
import { WaterTypeSelector } from "../components/WaterTypeSelector";

import { Chips } from "@/components/ui/Chips";
import { Radios } from "@/components/ui/Radios";
import { Icon } from "@/components/ui/Icon";
import BottomSheetSelect, {
  type SelectOption,
} from "@/components/ui/BottomSheetSelect";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { LocationField } from "@/components/ui/LocationField";
import type { LocationSelection } from "@/features/location/types/location.types";
import {
  createLocation,
  getCountries,
  type CountryOption,
} from "@/features/location/api/location.api";
import { getCurrentCustomerProfile } from "@/features/onboarding/api/profile.api";
import { createIdempotencyKey } from "@/utils/idempotency";
import { useCreateWaterRequest } from "../hooks/useCreateWaterRequest";
import type {
  WaterType,
  WaterUnit,
  WaterUrgency,
} from "../types/water.types";

const WATER_TYPE_VALUES: readonly WaterType[] = [
  "TAP",
  "BOREHOLE",
  "SPRING",
  "MINERAL",
  "BOTTLED",
  "OTHER",
];
const WATER_UNIT_VALUES: readonly WaterUnit[] = [
  "LITER",
  "CUBIC_METER",
  "BOTTLE",
  "JERRYCAN",
];

type RequestErrors = {
  qty?: string;
  loc?: string;
  countryId?: string;
};

const UNIT_EN: Record<WaterUnit, string> = {
  LITER: "Liters",
  JERRYCAN: "Jerrycans",
  CUBIC_METER: "Cubic meters",
  BOTTLE: "Bottles",
};

const EXPIRY_OPTIONS: SelectOption[] = [
  { id: "1", label: "1 hour" },
  { id: "3", label: "3 hours" },
  { id: "6", label: "6 hours" },
  { id: "12", label: "12 hours" },
  { id: "24", label: "24 hours" },
  { id: "48", label: "48 hours" },
];

const isWaterType = (value: string): value is WaterType =>
  WATER_TYPE_VALUES.some((waterType) => waterType === value);

const isWaterUnit = (value: string): value is WaterUnit =>
  WATER_UNIT_VALUES.some((unit) => unit === value);

const getDefaultUnit = (type: WaterType): WaterUnit => {
  return type === "BOTTLED" || type === "MINERAL" ? "BOTTLE" : "LITER";
};

const getDefaultQuantity = (unit: WaterUnit): number => {
  switch (unit) {
    case "LITER":
      return 1000;

    case "JERRYCAN":
      return 5;

    case "CUBIC_METER":
      return 1;

    case "BOTTLE":
      return 12;

    default:
      return 1;
  }
};

const getAvailableUnits = (type: WaterType): WaterUnit[] => {
  return type === "BOTTLED"
    ? ["BOTTLE"]
    : ["LITER", "JERRYCAN", "CUBIC_METER", "BOTTLE"];
};

export function WaterRequestScreen() {
  const router = useRouter();

  const { t } = useTranslation();

  const params = useLocalSearchParams<{
    type?: string;
  }>();

  const initialType = Array.isArray(params.type) ? params.type[0] : params.type;
  const startingType =
    initialType && isWaterType(initialType) ? initialType : "BOREHOLE";
  const { createRequest, isLoading, error, isError } = useCreateWaterRequest();
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [countryLoadError, setCountryLoadError] = useState("");
  const [countryId, setCountryId] = useState("");
  const [persistedLocationId, setPersistedLocationId] = useState<string | null>(
    null,
  );
  const [submitError, setSubmitError] = useState("");

  const [type, setType] = useState<WaterType>(startingType);

  const [unit, setUnit] = useState<WaterUnit>(getDefaultUnit(startingType));

  const [qty, setQty] = useState(
    getDefaultQuantity(getDefaultUnit(startingType)),
  );

  const [urg, setUrg] = useState<WaterUrgency>("STANDARD");

  const [delivery, setDelivery] = useState(true);

  const [loc, setLoc] = useState<LocationSelection | null>(null);

  const [exp, setExp] = useState("6");

  const [err, setErr] = useState<RequestErrors>({});

  const step = unit === "LITER" ? 100 : 1;

  const units = getAvailableUnits(type);

  useEffect(() => {
    let active = true;

    getCountries()
      .then((result) => {
        if (active) {
          setCountries(result);
          if (result.length === 0) {
            setCountryLoadError(t("No countries are available."));
          }
        }
      })
      .catch((caught: unknown) => {
        if (active) {
          setCountryLoadError(
            caught instanceof Error
              ? caught.message
              : t("Unable to load countries."),
          );
        }
      });

    return () => {
      active = false;
    };
  }, [t]);

  /**
   * Handle water type selection.
   * Update the unit and quantity when the water type changes.
   */
  const handleTypeChange = (nextType: string) => {
    if (!isWaterType(nextType)) return;

    setType(nextType);

    const nextUnit = getDefaultUnit(nextType);

    setUnit(nextUnit);
    setQty(getDefaultQuantity(nextUnit));

    setErr({});
  };

  /**
   * Handle quantity unit selection.
   */
  const handleUnitChange = (nextUnit: string) => {
    if (!isWaterUnit(nextUnit)) return;

    setUnit(nextUnit);
    setQty(getDefaultQuantity(nextUnit));

    setErr((previous) => ({
      ...previous,
      qty: undefined,
    }));
  };

  /**
   * Handle quantity adjustment.
   */
  const handleQuantityChange = (increment: number) => {
    setQty((previous) => Math.max(0, previous + increment));

    setErr((previous) => ({
      ...previous,
      qty: undefined,
    }));
  };

  /**
   * Handle delivery location selection.
   */
  const handleLocationChange = (location: LocationSelection) => {
    setLoc(location);
    setPersistedLocationId(null);
    setSubmitError("");

    setErr((previous) => ({
      ...previous,
      loc: undefined,
    }));
  };

  /**
   * Validate and submit water request.
   */
  const handleSubmit = async () => {
    const errors: RequestErrors = {};

    if (!qty || qty <= 0) {
      errors.qty = t("Enter a quantity greater than zero");
    }

    if (!loc) {
      errors.loc = t("Choose a service location");
    }

    if (!countryId) {
      errors.countryId = t("Choose the location country");
    }

    setErr(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitError("");

    try {
      if (!loc || !countryId) {
        throw new Error(t("Choose a service location and country."));
      }

      const customer = await getCurrentCustomerProfile();
      if (!customer.id) {
        throw new Error(t("The customer profile response did not include an ID."));
      }

      let deliveryLocationId = persistedLocationId;

      if (!deliveryLocationId) {
        const location = await createLocation(
          {
            countryId,
            label: loc.label || undefined,
            localityName: loc.locality || undefined,
            landmark: loc.landmark || undefined,
            coordinates: {
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
          },
          createIdempotencyKey("ndensi-water-location"),
        );
        deliveryLocationId = location.id;
        setPersistedLocationId(location.id);
      }

      const request = await createRequest({
        customerId: customer.id,
        waterType: type,
        quantity: qty,
        unit,
        urgency: urg,
        deliveryLocationId,
        deliveryRequired: delivery,
        channel: "MOBILE",
        expiresAt: new Date(
          Date.now() + Number(exp) * 60 * 60 * 1000,
        ).toISOString(),
      });

      router.push({
        pathname: "/(app)/(customer)/water/[id]/providers",
        params: { id: request.id },
      });
    } catch (caught: unknown) {
      setSubmitError(
        caught instanceof Error
          ? caught.message
          : t("Unable to create the water request."),
      );
    }
  };

  return (
    <Screen
      title={t("Water request")}
      footer={
        <Button tone="water" onPress={handleSubmit} loading={isLoading}>
          <Icon name="Search" size={14} color="#FFFFFF" />
          <Text className="text-sm font-semibold text-white">
            {t("Find providers")}
          </Text>
        </Button>
      }
    >
      {/* Water type */}
      <WaterTypeSelector value={type} onChange={handleTypeChange} />

      {submitError || (isError && error) ? (
        <Text accessibilityRole="alert" className="mb-4 text-[13px] text-bad">
          {submitError ||
            (error instanceof Error
              ? error.message
              : t("Unable to create the water request."))}
        </Text>
      ) : null}

      {/* Quantity */}
      <View className="mb-2">
        <Text className="mb-3 text-sm font-semibold text-ink">
          {t("Quantity")}
        </Text>

        <View className="mb-2 rounded-2xl border border-line bg-white p-4">
          <View className="flex-row items-center justify-between">
            {/* Decrease quantity */}
            <Pressable
              onPress={() => handleQuantityChange(-step)}
              disabled={qty <= 1}
              className="h-11 w-11 items-center justify-center rounded-xl bg-gray-100 disabled:opacity-40"
            >
              <Icon name="Minus" size={19} color="#263238" />
            </Pressable>

            {/* Quantity value */}
            <View className="items-center">
              <Text className="text-3xl font-bold text-ink">
                {qty.toLocaleString()}
              </Text>

              <Text className="mt-1 text-xs text-mute">{t(UNIT_EN[unit])}</Text>
            </View>

            {/* Increase quantity */}
            <Pressable
              onPress={() => handleQuantityChange(step)}
              className="h-11 w-11 items-center justify-center rounded-xl bg-aqua"
            >
              <Icon name="Plus" size={19} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {err.qty && (
          <Text className="mb-2 text-[13px] text-bad">{err.qty}</Text>
        )}
      </View>

      {/* Quantity units */}
      <View className="mb-5">
        <Chips
          tone="water"
          value={unit}
          onChange={handleUnitChange}
          options={units.map((item) => ({
            id: item,
            label: t(UNIT_EN[item]),
          }))}
        />
      </View>

      {/* Urgency */}
      <View className="mb-5">
        <Text className="mb-3 text-sm font-semibold text-ink">
          {t("Urgency")}
        </Text>

        <Radios
          tone="water"
          value={urg}
          onChange={setUrg}
          options={[
            {
              id: "STANDARD",
              label: t("Standard"),
              sub: t("Within the day"),
              icon: "Clock",
            },
            {
              id: "URGENT",
              label: t("Urgent"),
              sub: t("Within 2 hours"),
              icon: "Timer",
            },
            {
              id: "EMERGENCY",
              label: t("Emergency"),
              sub: t("As fast as possible"),
              icon: "AlertCircle",
            },
          ]}
        />
      </View>

      {/* Delivery preference */}
      <View className="mb-5 rounded-2xl border border-line bg-white p-4">
        <Switch
          on={delivery}
          onChange={setDelivery}
          label="Deliver to my location"
          sub="Turn off to collect it yourself"
        />
      </View>

      {/* A service location is required by the water-request contract for delivery and pickup. */}
      <BottomSheetSelect
        label="Country"
        value={countryId}
        options={countries.map((country) => ({
          id: country.id,
          label: country.name,
        }))}
        onChange={(id) => {
          setCountryId(id);
          setPersistedLocationId(null);
          setErr((previous) => ({ ...previous, countryId: undefined }));
        }}
        error={
          err.countryId ||
          (countryLoadError ? t("Unable to load countries.") : undefined)
        }
        tone="water"
        placeholder="Select country"
      />
      {countryLoadError ? (
        <Text className="mb-3 text-[13px] text-bad">{countryLoadError}</Text>
      ) : null}
      <LocationField
        label={delivery ? t("Delivery location") : t("Pickup location")}
        value={loc}
        onChange={handleLocationChange}
        error={err.loc}
        tone="water"
      />

      {/* Request expiry */}
      <View className="mb-5">
        <BottomSheetSelect
          label="Request valid for"
          value={String(exp)}
          options={EXPIRY_OPTIONS}
          onChange={setExp}
          tone="water"
          placeholder="Select expiry time"
        />
      </View>

      {/* <View className="absolute bottom-0 left-0 right-0 z-50 border-t border-line bg-white px-4 pb-6 pt-3">
        <Button tone="water" onPress={handleSubmit}>
          <Icon name="Search" size={14} color="#FFFFFF" />
          <Text className="text-sm font-semibold text-white">
            {t("Find providers")}
          </Text>
        </Button>
      </View> */}
    </Screen>
  );
}

export default WaterRequestScreen;
