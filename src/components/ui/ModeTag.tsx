import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { Text } from "react-native";
import { Icon } from "./Icon";

export const ModeTag = ({ m }: { m: string }) => {
  const { t } = useTranslation();
  const map: any = {
    SALE: ["Sale", "bg-gold-soft text-warn", "Banknote"],
    FREE: ["Free", "bg-leaf-soft text-ok", "Gift"],
    COLLECTION_SERVICE: [
      "Collection service",
      "bg-aqua-soft text-aqua-deep",
      "Truck",
    ],
  };
  return (
    <Text
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        map[m][1],
      )}
    >
      <Icon name={map[m][2]} size={13} />
      {t(map[m][0])}
    </Text>
  );
};
