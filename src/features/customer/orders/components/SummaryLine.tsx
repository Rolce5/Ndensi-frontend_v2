import { View, Text } from "react-native";

export default function SummaryLine({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View className="flex-row items-start justify-between gap-4">
      <Text className="flex-1 text-sm text-mute">
        {label}
      </Text>

      <Text className="max-w-[60%] text-right text-sm font-medium text-ink">
        {value}
      </Text>
    </View>
  );
}