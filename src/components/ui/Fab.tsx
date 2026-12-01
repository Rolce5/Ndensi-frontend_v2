import { Pressable , Text} from "react-native";
import { Icon } from "./Icon";
import { cn } from "@/utils/cn";
import { Tone } from "@/types";
import { toneCls } from "@/theme/tones";

export const Fab = ({
  icon,
  label,
  onPress,
  tone = "waste",
}: {
  icon: string;
  label: string;
  onPress: () => void;
  tone?: Tone;
}) => (
  <Pressable
    onPress={onPress}
    className={cn(
      "absolute right-4 bottom-24 z-20 h-14 pl-4 pr-5 rounded-full font-semibold shadow-lg flex-row items-center justify-center gap-2",
      toneCls[tone].bg,
    )}
  >
    <Icon name={icon} color="#fff" /> <Text className="text-white "> {label}</Text>
  </Pressable>
);
