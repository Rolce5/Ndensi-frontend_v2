import { statusMap } from "@/config/status-config";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { Icon } from "./Icon";

export const Status = ({ s }: { s: string }) => {
  const { t } = useTranslation();
  const m = statusMap[s] ?? ["bg-line text-mute", "Circle", s];
  return (
    <View
      className={cn(
        "flex-row items-center gap-1 rounded-full px-2.5 py-1",
        m[0],
      )}
    >
      <Icon name={m[1]} size={13} />
      <Text className="text-xs font-semibold" numberOfLines={1}>
        {t(m[2])}
      </Text>
    </View>
  );
};
