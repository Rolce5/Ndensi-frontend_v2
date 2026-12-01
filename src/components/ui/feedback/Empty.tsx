import { Text, View } from "react-native";
import { Icon } from "../Icon";

export const Empty = ({
  icon,
  title,
  body,
  action,
}: {
  icon: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
}) => (
  <View className="flex flex-col items-center text-center py-12 px-6">
    <View className="size-16 rounded-full bg-line/70  items-center justify-center text-mute mb-4">
      <Icon name={icon} size={28} />
    </View>
    <Text className="font-head font-semibold text-base">{title}</Text>
    {body && (
      <Text className="text-sm text-mute mt-1 max-w-[260px]">{body}</Text>
    )}
    {action && <View className="mt-4 w-full max-w-[240px]">{action}</View>}
  </View>
);
