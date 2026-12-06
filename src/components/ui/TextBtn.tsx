import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { Pressable, Text } from "react-native";

export const TextBtn = ({ children, onPress, tone = "waste" }: any) => (
  <Pressable
    onPress={onPress}
   
  >
    <Text  className={cn(
      "text-sm font-semibold min-h-8 px-1",
      toneCls[tone as Tone].text,
    )}> {children}</Text>
   
  </Pressable>
);
