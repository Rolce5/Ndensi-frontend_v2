import { View } from "react-native";

export const SkeletonList = ({ n = 4 }: { n?: number }) => (
  <View className="flex gap-3 py-2" aria-busy>
    {Array.from({ length: n }).map((_, i) => (
      <View key={i} className="flex-row gap-3 items-center">
        <View className=" size-12 rounded-full bg-line animate-pulse" />
        <View className="flex-1 flex gap-2">
          <View className=" h-3 w-2/3 bg-line animate-pulse" />
          <View className=" h-3 w-1/3 bg-line animate-pulse" />
        </View>
      </View>
    ))}
  </View>
);
