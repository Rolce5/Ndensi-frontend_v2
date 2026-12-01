import { View } from "react-native";

export const SkeletonList = ({ n = 4 }: { n?: number }) => (
  <View className="space-y-3 py-2" aria-busy>
    {Array.from({ length: n }).map((_, i) => (
      <View key={i} className="flex gap-3 items-center">
        <View className=" size-12" />
        <View className="flex-1 space-y-2">
          <View className=" h-3 w-2/3 bg-line animate-pulse" />
          <View className=" h-3 w-1/3 bg-line animate-pulse" />
        </View>
      </View>
    ))}
  </View>
);
