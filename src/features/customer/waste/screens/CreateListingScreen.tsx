import { Screen } from "@/components/layout/Screen";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chips";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { Field } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import {
    ImageSourcePicker,
    ImageUploadGrid,
    useImagePicker,
} from "@/components/ui/image-upload";
import Lines from "@/components/ui/Lines";
import { LocationField } from "@/components/ui/LocationField";
import { Qty } from "@/components/ui/Qty";
import { Radios } from "@/components/ui/Radios";
import { Steps } from "@/components/ui/Steps";
import { Switch } from "@/components/ui/Switch";
import {
    createLocation,
    getCountries,
} from "@/features/location/api/location.api";
import { LocationSelection } from "@/features/location/types/location.types";
import { getCurrentCustomerProfile } from "@/features/onboarding/api/profile.api";
import type { components } from "@/generated/schema";
import { cn } from "@/utils/cn";
import { fmt } from "@/utils/formatAmount";
import { createIdempotencyKey } from "@/utils/idempotency";
import { num, UNIT_EN } from "@/utils/utils";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { ListingPublished } from "../components/ListingPublished";
import { useCreateWasteListing } from "../hooks/useCreateWasteListing";
import { useListing } from "../hooks/useListing";
import { useUpdateWasteListing } from "../hooks/useUpdateWasteListing";
import { useWasteCategories } from "../hooks/useWasteCategories";
import { TransactionMode, UpdateWasteListingPayload, WasteUnit } from "../types";
import { catIcon, catName, CONDITIONS } from "../utils/waste.utils";

type WasteListingResponse = components["schemas"]["WasteListingResponse"];

export default function CreateListingScreen() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editId = id || undefined;
  const {
    listing,
    isLoading: listingLoading,
    isError: listingError,
    error: listingFetchError,
    refetch: refetchListing,
  } = useListing(editId ?? "");

  if (editId && listingLoading) {
    return (
      <Screen title={t("Edit listing")}>
        <SkeletonList n={5} />
      </Screen>
    );
  }

  if (editId && listingError) {
    return (
      <Screen title={t("Edit listing")}>
        <Alert kind="error" title={t("Unable to load listing")}>
          {listingFetchError instanceof Error
            ? listingFetchError.message
            : t("Try again in a moment.")}
        </Alert>
        <View className="mt-3">
          <Button variant="secondary" onPress={() => void refetchListing()}>
            {t("Try again")}
          </Button>
        </View>
      </Screen>
    );
  }

  if (editId && !listing) {
    return (
      <Screen title={t("Edit listing")}>
        <Empty
          icon="Package"
          title={t("Listing not found")}
          body={t("This listing may have been removed or is unavailable.")}
        />
      </Screen>
    );
  }

  return (
    <ListingForm
      key={editId ?? "create"}
      editId={editId}
      existingListing={listing}
    />
  );
}

function ListingForm({
  editId,
  existingListing,
}: {
  editId?: string;
  existingListing?: WasteListingResponse;
}) {
  const { t } = useTranslation();
  const {
    categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesFetchError,
    refetch: refetchCategories,
  } = useWasteCategories();
  const [step, setStep] = useState(1);
  const [f, setF] = useState(() => {
    const location = existingListing?.location;
    const loc: LocationSelection | null =
      typeof location?.latitude === "number" &&
      typeof location.longitude === "number"
        ? {
            latitude: location.latitude,
            longitude: location.longitude,
            label:
              location.label ?? location.locality ?? location.city ?? "",
            locality: location.locality ?? location.city ?? "",
          }
        : null;

    return {
      cat: existingListing?.category?.id ?? "",
      qty: existingListing?.quantity?.total ?? 50,
      unit: (existingListing?.quantity?.unit ?? "KILOGRAM") as WasteUnit,
      cond: "Clean",
      title: existingListing?.title ?? "",
      desc: existingListing?.description ?? "",
      mode: (existingListing?.transactionMode ?? "SALE") as TransactionMode,
      price:
        existingListing?.pricing?.unitPrice != null
          ? String(existingListing.pricing.unitPrice)
          : "",
      fee:
        existingListing?.pricing?.collectionFee != null
          ? String(existingListing.pricing.collectionFee)
          : "",
      pickup: existingListing?.pickupRequired ?? true,
      loc,
    };
  });
  const [e, setE] = useState<any>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [publishedListing, setPublishedListing] = useState<{
    id?: string;
    title?: string;
    categoryName?: string;
    quantity?: number;
    unit?: string;
  } | null>(null);
  const { createListing, isLoading: busy } = useCreateWasteListing();
  const { updateListing, isLoading: updateBusy } = useUpdateWasteListing();
  const set = (k: string) => (v: any) => {
    setF((p) => ({ ...p, [k]: v }));
    setE((p: any) => ({ ...p, [k]: "" }));
  };
  const { images, pickImages, takePhoto, removeImage, loading } =
    useImagePicker({ maxImages: 5 });

  const [imagePickerVisible, setImagePickerVisible] = useState(false);

  const next = () => {
    const er: any = {};
    if (step === 1 && !f.cat) er.cat = t("Choose a material category");
    if (step === 2) {
      if (!(f.qty > 0)) er.qty = t("Enter a quantity greater than zero");
      if (!f.title.trim()) er.title = t("Give your listing a title");
    }
    if (step === 3) {
      if (f.mode === "SALE" && !(Number(f.price) > 0))
        er.price = t("Enter a price per unit");
      if (f.mode === "COLLECTION_SERVICE" && !(Number(f.fee) > 0))
        er.fee = t("Enter the collection fee");
    }
    if (step === 4 && !f.loc && !editId)
      er.loc = t("Choose the pickup location");
    setE(er);
    if (Object.keys(er).length) return;
    setStep(step + 1);
  };
  //   const publish = () =>
  //     guard("publish", () => {
  //       setBusy(true);
  //       setTimeout(() => {
  //         const id = addListing({
  //           title: f.title,
  //           category: f.cat,
  //           mode: f.mode,
  //           qty: f.qty,
  //           avail: f.qty,
  //           unit: f.unit,
  //           price: Number(f.price) || 0,
  //           fee: Number(f.fee) || 0,
  //           status: "OPEN",
  //           location: f.loc!.locality,
  //           condition: f.cond,
  //           producer: "You",
  //           pickupRequired: f.pickup,
  //           x: f.loc!.x,
  //           y: f.loc!.y,
  //           distanceKm: 0,
  //           desc: f.desc,
  //           mine: true,
  //         });
  //         router.replace("w.published", { id });
  //       }, 900);
  //     });

  const publish = async () => {
    if (!f.loc && !editId) {
      setSubmitError(t("Choose the pickup location"));
      return;
    }

    try {
      setSubmitError(null);

      if (editId && existingListing) {
        const payload: UpdateWasteListingPayload = {};
        if (f.cat !== existingListing.category?.id) {
          payload.categoryId = f.cat;
        }
        if (f.title !== (existingListing.title ?? "")) {
          payload.title = f.title.trim();
        }
        if (f.desc !== (existingListing.description ?? "")) {
          payload.description = f.desc.trim();
        }
        if (f.qty !== existingListing.quantity?.total) {
          payload.quantity = f.qty;
        }
        if (
          f.mode === "SALE" &&
          Number(f.price) !== existingListing.pricing?.unitPrice
        ) {
          payload.unitPrice = Number(f.price);
        }
        if (
          f.mode === "COLLECTION_SERVICE" &&
          Number(f.fee) !== existingListing.pricing?.collectionFee
        ) {
          payload.collectionFee = Number(f.fee);
        }
        if (f.pickup !== existingListing.pickupRequired) {
          payload.pickupRequired = f.pickup;
        }

        const currentLocation = existingListing.location;
        const locationLabel =
          currentLocation?.label ??
          currentLocation?.locality ??
          currentLocation?.city ??
          "";
        const locationLocality =
          currentLocation?.locality ?? currentLocation?.city ?? "";
        const locationChanged =
          !!f.loc &&
          (f.loc.latitude !== currentLocation?.latitude ||
            f.loc.longitude !== currentLocation?.longitude ||
            f.loc.label !== locationLabel ||
            f.loc.locality !== locationLocality);

        if (locationChanged && f.loc) {
          const countries = await getCountries();
          const countryName = currentLocation?.country?.trim().toLowerCase();
          const country = countries.find(
            (item) => item.name.trim().toLowerCase() === countryName,
          );
          if (!country?.id) {
            throw new Error(
              t("Unable to match the listing country to a supported country."),
            );
          }

          const location = await createLocation(
            {
              countryId: country.id,
              label: f.loc.label || undefined,
              localityName: f.loc.locality || undefined,
              landmark: f.loc.landmark || undefined,
              coordinates: {
                latitude: f.loc.latitude,
                longitude: f.loc.longitude,
              },
            },
            createIdempotencyKey("ndensi-waste-location"),
          );
          payload.locationId = location.id;
        }

        if (Object.keys(payload).length > 0) {
          await updateListing({ listingId: editId, payload });
        }
        router.back();
        return;
      }

      if (!f.loc) {
        throw new Error(t("Choose the pickup location"));
      }

      const customer = await getCurrentCustomerProfile();
      if (!customer.id) {
        throw new Error(
          t("The customer profile response did not include an ID."),
        );
      }

      const countries = await getCountries();
      if (!countries[0]?.id) {
        throw new Error(t("No country is available for this location."));
      }

      const isPaidTransaction =
        f.mode === "SALE" || f.mode === "COLLECTION_SERVICE";
      const currencyId = countries[0].defaultCurrency?.id;

      if (isPaidTransaction && !currencyId) {
        throw new Error(t("No currency is configured for this location."));
      }

      const location = await createLocation(
        {
          countryId: countries[0].id,
          label: f.loc.label || undefined,
          localityName: f.loc.locality || undefined,
          landmark: f.loc.landmark || undefined,
          coordinates: {
            latitude: f.loc.latitude,
            longitude: f.loc.longitude,
          },
        },
        createIdempotencyKey("ndensi-waste-location"),
      );

      const category = categories.find((item) => item.id === f.cat);
      const listing = await createListing({
        producerCustomerId: customer.id,
        categoryId: f.cat,
        title: f.title,
        description: f.desc || undefined,
        transactionMode: f.mode,
        quantity: f.qty,
        unit: f.unit,
        locationId: location.id,
        currencyId: isPaidTransaction ? currencyId : undefined,
        unitPrice: f.mode === "SALE" ? Number(f.price) : 0,
        collectionFee: f.mode === "COLLECTION_SERVICE" ? Number(f.fee) : 0,
        pickupRequired: f.pickup,
      });

      setPublishedListing({
        id: listing.id,
        title: listing.title ?? f.title,
        categoryName:
          listing.category?.name ?? category?.name ?? category?.code,
        quantity: listing.quantity?.total,
        unit: listing.quantity?.unit,
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : t(
              editId
                ? "Unable to update the listing."
                : "Unable to publish the listing.",
            ),
      );
    }
  };

  if (publishedListing) {
    const openListing = () => {
      if (publishedListing.id) {
        router.replace({
          pathname: "/(app)/(customer)/(tabs)/waste/listings/[id]",
          params: { id: publishedListing.id },
        });
      }
    };

    return (
      <Screen title={null} noBack>
        <ListingPublished
          listing={publishedListing}
          onView={openListing}
          onDashboard={() => router.replace("/(app)/(customer)/(tabs)")}
        />
      </Screen>
    );
  }

  return (
    <Screen
      title={t(editId ? "Edit listing" : "Create listing")}
      onBack={() => {
        if (step > 1) {
          setStep(step - 1);
        } else {
          router.back();
        }
      }}
      footer={
        step < 5 ? (
          <Button onPress={next}>
            {step === 4 ? t("Review listing") : t("Continue")}
          </Button>
        ) : (
          <Button
            loading={busy || updateBusy}
            icon={editId ? "Check" : "Rocket"}
            onPress={publish}
          >
            {t(editId ? "Save changes" : "Publish listing")}
          </Button>
        )
      }
    >
      <Steps n={step} of={5} tone="waste" />
      {step === 1 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("What material do you have?")}
          </Text>
          {categoriesLoading ? (
            <SkeletonList n={6} />
          ) : categoriesError ? (
            <View className="rounded-2xl border border-line bg-white p-4">
              <Text className="text-sm text-bad">
                {categoriesFetchError instanceof Error
                  ? categoriesFetchError.message
                  : t("Unable to load waste categories")}
              </Text>
              <View className="mt-3">
                <Button
                  variant="secondary"
                  onPress={() => void refetchCategories()}
                >
                  {t("Try again")}
                </Button>
              </View>
            </View>
          ) : (
            <View className="flex-row flex-wrap justify-between gap-y-3">
              {categories.map((c) => (
                <Pressable
                  key={c.id}
                  onPress={() => {
                    set("cat")(c.id ?? "");
                    if (!f.title) set("title")(c.name ?? c.code ?? "");
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: f.cat === c.id }}
                  className={cn(
                    "w-[48.5%] min-h-28 rounded-2xl border-2 bg-white p-4 items-start justify-between",
                    f.cat === c.id ? "border-leaf bg-leaf-soft" : "border-line",
                  )}
                >
                  <View className="h-10 w-10 items-center justify-center rounded-xl bg-leaf">
                    <Icon name="Package" color="#fff" />
                  </View>

                  <Text className="text-[15px] font-medium text-ink">
                    {c.name ?? c.code}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
          {e.cat && <Text className="text-[13px] text-bad mt-2">{e.cat}</Text>}
        </>
      )}
      {step === 2 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("Quantity and condition")}
          </Text>
          <View className="bg-white border border-line rounded-2xl p-4 mb-2">
            <Qty
              tone="waste"
              value={f.qty}
              onChange={set("qty")}
              step={f.unit === "KILOGRAM" ? 10 : 1}
              unit={t(UNIT_EN[f.unit])}
            />
          </View>
          {e.qty && <Text className="text-[13px] text-bad">{e.qty}</Text>}
          {editId ? (
            <Alert kind="info">
              {t("The unit cannot be changed after a listing is created.")}:{" "}
              {t(UNIT_EN[f.unit])}
            </Alert>
          ) : (
            <>
              <Chips
                value={f.unit}
                onChange={set("unit")}
                options={(
                  [
                    "KILOGRAM",
                    "TONNE",
                    "BAG",
                    "ITEM",
                    "LITER",
                    "CUBIC_METER",
                  ] as const
                ).map((u) => ({ id: u, label: t(UNIT_EN[u]) }))}
              />
              <Text className="text-sm font-medium mt-4 mb-2">
                {t("Material condition")}
              </Text>
              <Chips
                value={f.cond}
                onChange={set("cond")}
                options={CONDITIONS.map((c) => ({ id: c, label: t(c) }))}
              />
            </>
          )}
          <View className="h-4" />
          <Field
            label={t("Title")}
            value={f.title}
            onChange={set("title")}
            error={e.title}
            required
          />
          <Field
            label={t("Description")}
            multiline
            value={f.desc}
            onChange={set("desc")}
            hint={t("Condition is saved with the description.")}
          />
          {!editId && (
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-semibold text-ink">
                  {t("Listing photos")}
                </Text>

                <Text className="text-xs text-mute">{images.length}/5</Text>
              </View>

              <ImageUploadGrid
                images={images}
                onAdd={() => setImagePickerVisible(true)}
                onRemove={removeImage}
                maxImages={5}
                disabled={loading}
              />

              <ImageSourcePicker
                visible={imagePickerVisible}
                onClose={() => setImagePickerVisible(false)}
                onCamera={takePhoto}
                onGallery={pickImages}
                disabled={loading}
              />
            </View>
          )}
        </>
      )}
      {step === 3 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("How do you want to offer it?")}
          </Text>
          {editId ? (
            <Alert kind="info">
              {t(
                "The transaction type cannot be changed after a listing is created.",
              )}
            </Alert>
          ) : (
            <Radios
              value={f.mode}
              onChange={set("mode")}
              options={[
                {
                  id: "SALE",
                  icon: "Banknote",
                  label: t("Sale"),
                  sub: t("Set a price per unit"),
                },
                {
                  id: "FREE",
                  icon: "Gift",
                  label: t("Free"),
                  sub: t("Give it away to a taker"),
                },
                {
                  id: "COLLECTION_SERVICE",
                  icon: "Truck",
                  label: t("Collection service"),
                  sub: t("You pay a fee to have it collected"),
                },
              ]}
            />
          )}
          <View className="h-4" />
          {f.mode === "SALE" && (
            <Field
              label={`${t("Price per unit")} (XAF / ${t(UNIT_EN[f.unit])})`}
              value={f.price}
              onChange={(v: string) => set("price")(v.replace(/\D/g, ""))}
              error={e.price}
              keyboardType="numeric"
              required
            />
          )}
          {f.mode === "COLLECTION_SERVICE" && (
            <Field
              label={`${t("Collection fee")} (XAF)`}
              value={f.fee}
              onChange={(v: string) => set("fee")(v.replace(/\D/g, ""))}
              error={e.fee}
              keyboardType="numeric"
              required
            />
          )}
          {f.mode === "FREE" && (
            <Alert kind="info">
              {t("No price needed. Takers collect it from you.")}
            </Alert>
          )}
          <View className="bg-white rounded-2xl border border-line p-4 mt-4">
            <Switch
              on={f.pickup}
              onChange={set("pickup")}
              label={t("Pickup required")}
              sub={t("A transporter or taker must come to you")}
            />
          </View>
        </>
      )}
      {step === 4 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("Where is the material?")}
          </Text>
          <LocationField
            tone="waste"
            label={t("Pickup location")}
            value={f.loc}
            onChange={(location) => set("loc")(location)}
            error={e.loc}
          />
        </>
      )}
      {step === 5 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("Review your listing")}
          </Text>
          <View className="bg-white rounded-2xl border border-line p-4 space-y-3">
            <View className="flex-row items-center gap-3">
              <View className="size-12 rounded-xl bg-leaf-soft text-leaf items-center justify-center">
                <Icon name={catIcon(f.cat)} />
              </View>
              <View>
                <Text className="font-semibold text-lg">{f.title}</Text>
                <Text className="text-[13px] text-mute">
                  {categories.find((item) => item.id === f.cat)?.name ??
                    categories.find((item) => item.id === f.cat)?.code ??
                    t(catName(f.cat))}
                </Text>
              </View>
            </View>
            <Lines
              rows={[
                [t("Quantity"), `${num(f.qty)} ${t(UNIT_EN[f.unit])}`],
                [t("Condition"), t(f.cond)],
                [
                  t("Listing type"),
                  t(
                    f.mode === "SALE"
                      ? "Sale"
                      : f.mode === "FREE"
                        ? "Free"
                        : "Collection service",
                  ),
                ],
                [
                  f.mode === "SALE" ? t("Price") : t("Collection fee"),
                  f.mode === "SALE"
                    ? fmt(+f.price)
                    : f.mode === "FREE"
                      ? t("Free")
                      : fmt(+f.fee),
                ],
                [t("Pickup location"), f.loc?.locality ?? ""],
              ]}
            />
          </View>
          {submitError && (
            <View className="mt-3">
              <Alert
                kind="error"
                title={t(editId ? "Unable to update listing" : "Unable to publish listing")}
              >
                {submitError}
              </Alert>
            </View>
          )}
        </>
      )}
    </Screen>
  );
}
