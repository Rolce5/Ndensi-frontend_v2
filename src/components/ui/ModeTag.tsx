import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { View, Text } from "react-native";
import { Icon } from "./Icon";

export const ModeTag = ({ m }: { m: string }) => {
  const { t } = useTranslation();

  const map: Record<string, [string, string, string]> = {
    SALE: ["Sale", "bg-gold-soft text-warn", "Banknote"],
    FREE: ["Free", "bg-leaf-soft text-ok", "Gift"],
    COLLECTION_SERVICE: [
      "Collection service",
      "bg-aqua-soft text-aqua-deep",
      "Truck",
    ],
  };

  const config = map[m];

  if (!config) return null;

  return (
    <View
      className={cn(
        "flex-row items-center self-start gap-1 rounded-full px-2.5 py-1",
        config[1],
      )}
    >
      <Icon name={config[2]} size={13} />
      <Text className="text-xs font-semibold">{t(config[0])}</Text>
    </View>
  );
};