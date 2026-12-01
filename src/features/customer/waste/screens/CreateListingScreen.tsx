import { useState } from "react";
import { TransactionMode, WasteUnit } from "../types";
import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/layout/Screen";
import Chips from "@/components/ui/Chips";
import { Steps } from "@/components/ui/Steps";
import { Radios } from "@/components/ui/Radios";
import { Field } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Alert";
import { Switch } from "@/components/ui/Switch";
import Lines from "@/components/ui/Lines";
import { Pressable, Text, View } from "react-native";
import { num, SAVED_SEL, UNIT_EN } from "@/utils/utils";
import { WASTE_CATEGORIES } from "../data";
import LocationField from "@/components/ui/LocationField";
import { cn } from "@/utils/cn";
import { Camera } from "lucide-react-native";
import { Icon } from "@/components/ui/Icon";
import {
  catIcon,
  catName,
  CONDITIONS,
  priceLabel,
} from "../utils/waster.utils";
import { useTranslation } from "react-i18next";
import { router } from "expo-router";
import { fmt } from "@/utils/formatAmount";
import { Qty } from "@/components/ui/Qty";
import { LocSel } from "@/types";
import {
  ImageUploadGrid,
  useImagePicker,
  ImageSourcePicker,
} from "@/components/ui/image-upload";
import { LocationSelection } from "@/features/location/types/location.types";

export default function CreateListingScreen() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [f, setF] = useState({
    cat: "",
    qty: 50,
    unit: "KILOGRAM" as WasteUnit,
    cond: "Clean",
    title: "",
    desc: "",
    mode: "SALE" as TransactionMode,
    price: "",
    fee: "",
    pickup: true,
    loc: null as LocationSelection | null,
  });
  const [e, setE] = useState<any>({});
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (v: any) => {
    setF((p) => ({ ...p, [k]: v }));
    setE((p: any) => ({ ...p, [k]: "" }));
  };
  const { images, pickImages, takePhoto, removeImage, loading, canAddMore } =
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
    if (step === 4 && !f.loc) er.loc = t("Choose the pickup location");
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
    try {
      setBusy(true);

      // Build the multipart request when connecting your API.
      const formData = new FormData();

      formData.append("title", f.title);
      formData.append("description", f.desc);
      formData.append("category", f.cat);
      formData.append("condition", f.cond);
      formData.append("quantity", String(f.qty));
      formData.append("unit", f.unit);
      formData.append("mode", f.mode);
      formData.append("price", String(Number(f.price) || 0));
      formData.append("fee", String(Number(f.fee) || 0));
      formData.append("pickupRequired", String(f.pickup));

      if (f.loc) {
        // formData.append("location", f.loc.locality);
        formData.append("latitude", String(f.loc.latitude));
        formData.append("longitude", String(f.loc.longitude));

        if (f.loc.landmark) {
          formData.append("landmark", f.loc.landmark);
        }
      }

      // Append all selected images.
      images.forEach((image, index) => {
        formData.append("images", {
          uri: image.uri,
          name: image.fileName ?? `listing-image-${index + 1}.jpg`,
          type: image.mimeType ?? "image/jpeg",
        } as any);
      });

      /*
       * Connect your API here:
       *
       * const response = await api.post(
       *   "/waste/listings",
       *   formData,
       *   {
       *     headers: {
       *       "Content-Type": "multipart/form-data",
       *     },
       *   },
       * );
       *
       * router.replace({
       *   pathname: "/(app)/(customer)/waste/published",
       *   params: { id: response.data.id },
       * });
       */

      console.log("Listing form prepared:", {
        ...f,
        images: images.map((image) => image.uri),
      });

      //  router.replace("w.published", { id });
    } catch (error) {
      console.error("Listing publication failed:", error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen
      title={t("Create listing")}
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
          <Button loading={busy} icon="Rocket" onPress={publish}>
            {t("Publish listing")}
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
          <View className="flex-row flex-wrap justify-between gap-y-3">
            {WASTE_CATEGORIES.map((c) => (
              <Pressable
                key={c.code}
                onPress={() => {
                  set("cat")(c.code);
                  if (!f.title) set("title")(t(c.en));
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: f.cat === c.code }}
                className={cn(
                  "w-[48.5%] min-h-28 rounded-2xl border-2 bg-white p-4 items-start justify-between",
                  f.cat === c.code ? "border-leaf bg-leaf-soft" : "border-line",
                )}
              >
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-leaf">
                  <Icon name={c.icon} color="#fff" />
                </View>

                <Text className="text-[15px] font-medium text-ink">
                  {t(c.en)}
                </Text>
              </Pressable>
            ))}
          </View>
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
        </>
      )}
      {step === 3 && (
        <>
          <Text className="font-head font-semibold text-lg mb-3">
            {t("How do you want to offer it?")}
          </Text>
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
                  {t(catName(f.cat))}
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
        </>
      )}
    </Screen>
  );
}
