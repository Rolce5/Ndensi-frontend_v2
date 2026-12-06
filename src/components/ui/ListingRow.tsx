import { Icon } from "@/components/ui/Icon";
import { ModeTag } from "@/components/ui/ModeTag";
import { Status } from "@/components/ui/Status";
import type { components } from "@/generated/schema";
import { catIcon, num, priceLabel, UNIT_EN } from "@/utils/utils";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
type WasteListingResponse = components["schemas"]["WasteListingResponse"];

export function ListingRow({
  l,
  onPress,
  dist
}: {
  l: WasteListingResponse;
  onPress?: () => void;
   dist?: boolean
}) {
  const { t } = useTranslation();
  const unit = l.quantity?.unit;

  return (
    <Pressable
      onPress={onPress}
      className="w-full flex-row items-start gap-3 px-4 py-3 text-left active:bg-paper"
    >
      <View className="size-11 rounded-xl bg-leaf-soft text-leaf items-center justify-center shrink-0">
        <Icon name={catIcon(l.category?.code ?? l.category?.name ?? "")} />
      </View>
      <View className="flex-1 min-w-0">
        <Text className="block font-semibold text-[15px] leading-5">
          {l.title}
        </Text>
        <Text className="block text-[13px] text-mute">
          {num(l.quantity?.available ?? 0)}{" "}
          {t(UNIT_EN[unit ?? ""] ?? unit ?? "")} · 
          {/* {t(l.condition)}{dist && ` · ${l.distanceKm} km`} */}
        </Text>
        <View className="flex-row gap-2 mt-1.5 flex-wrap">
          <ModeTag m={l.transactionMode ?? ""} />
          {l.status && l.status !== "OPEN" && <Status s={l.status} />}
        </View>
      </View>
      <Text className="text-right shrink-0 max-w-[104px] text-[13px] leading-4 font-semibold">
        {priceLabel(l, t)}
      </Text>
    </Pressable>
  );
}