import type { ReactNode } from "react";
import { View } from "react-native";

interface ListProps {
  children: ReactNode;
}

export function List({ children }: ListProps) {
  return (
    <View className="overflow-hidden rounded-2xl border border-line bg-white">
      {children}
    </View>
  );
}