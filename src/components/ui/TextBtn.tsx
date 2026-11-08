import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { Pressable } from "react-native";

export const TextBtn = ({ children, onClick, tone = 'waste' }: any) => (
  <Pressable onClick={onClick} className={cn('text-sm font-semibold min-h-8 px-1', toneCls[tone as Tone].text)}>{children}</Pressable>
)