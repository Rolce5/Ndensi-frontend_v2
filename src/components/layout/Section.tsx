import { cn } from "@/utils/cn";
import { View, Text } from "react-native";

export const Section = ({ title, action, children, className }: any) => (
  <View className={cn('mt-6', className)}>
    <View className="flex-row items-center justify-between mb-2">
      <Text className="font-head font-semibold text-[15px]">{title}</Text>
      {action}
    </View>
    {children}
  </View>
)