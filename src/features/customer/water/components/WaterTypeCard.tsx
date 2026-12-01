import { Droplets, ChevronRight } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Pressable, View , Text} from "react-native";


interface WaterType {
  id: string;
  en: string;
}
interface WaterTypeCardProps {
  waterType: WaterType;
  offeringsCount: number;
  onPress: () => void;
}

export function WaterTypeCard({
  waterType,
  offeringsCount,
  onPress,
}: WaterTypeCardProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      className="min-h-16 flex-row items-center gap-3 rounded-xl border border-line bg-white p-3 active:bg-aqua-soft"
    >
      {/* Water icon */}
      <View className="size-11 items-center justify-center rounded-xl bg-aqua-soft">
        <Droplets size={21} color="#01579B" />
      </View>

      {/* Water information */}
      <View className="flex-1">
        <Text className="font-medium text-charcoal">
          {t(waterType.en)}
        </Text>

        <Text className="mt-0.5 text-[13px] text-mute">
          {offeringsCount} {t("offerings nearby")}
        </Text>
      </View>

      {/* Navigation indicator */}
      <ChevronRight
        size={18}
        color="#8A9699"
      />
    </Pressable>
  );
}