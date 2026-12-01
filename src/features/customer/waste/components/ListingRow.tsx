import { useTranslation } from "react-i18next";
import { Listing } from "../types";
import { num, UNIT_EN } from "@/utils/utils";
import { Icon } from "@/components/ui/Icon";
import { Pressable, View, Text } from "react-native";
import { ModeTag } from "@/components/ui/ModeTag";
import { Status } from "@/components/ui/Status";
import { catIcon, priceLabel } from "../utils/waster.utils";

export function ListingRow({
  l,
  onPress,
  dist,
}: {
  l: Listing;
  onPress: () => void;
  dist?: boolean;
}) {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      className="w-full flex items-start gap-3 px-4 py-3 text-left active:bg-paper"
    >
      <View className="size-11 rounded-xl bg-leaf-soft text-leaf grid place-items-center shrink-0">
        <Icon name={catIcon(l.category)} />
      </View>
      <View className="flex-1 min-w-0">
        <Text className="block font-semibold text-[15px] leading-5">
          {l.title}
        </Text>
        <Text className="block text-[13px] text-mute">
          {num(l.avail)} {t(UNIT_EN[l.unit])} · {t(l.condition)}
          {dist && ` · ${l.distanceKm} km`}
        </Text>
        <View className="flex gap-2 mt-1.5 flex-wrap">
          <ModeTag m={l.mode} />
          {l.status !== "OPEN" && <Status s={l.status} />}
        </View>
      </View>
      <Text className="text-right shrink-0 max-w-[104px] text-[13px] leading-4 font-semibold">
        {priceLabel(l, t)}
      </Text>
    </Pressable>
  );
}
