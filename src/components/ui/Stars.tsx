import { Star } from "lucide-react-native";
import { View } from "react-native";

interface StarsProps {
  n: number;
  size?: number;
}

export function Stars({ n, size = 14 }: StarsProps) {
  return (
    <View
      className="flex-row items-center gap-1"
      accessibilityLabel={`${n}/5`}
      accessibilityRole="image"
    >
      {[1, 2, 3, 4, 5].map((i) => {
        const active = i <= Math.round(n);

        return (
          <Star
            key={i}
            size={size}
            color={active ? "#F9A825" : "#DCE1E3"}
            fill={active ? "#F9A825" : "transparent"}
            strokeWidth={2}
          />
        );
      })}
    </View>
  );
}