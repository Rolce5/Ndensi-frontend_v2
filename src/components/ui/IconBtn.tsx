import { Pressable } from "react-native";
import { Icon } from "./Icon";
import { cn } from "@/utils/cn";

export const IconBtn = ({ icon, label, onPress, dark }: { icon: string; label: string; onPress?: () => void; dark?: boolean }) => (
  <Pressable aria-label={label} onPress={onPress} className={cn('size-11 rounded-full items-center justify-center active:scale-95', dark ? 'bg-white/15 text-white' : 'bg-white border border-line text-ink')}>
    <Icon name={icon} size={20} />
  </Pressable>
)