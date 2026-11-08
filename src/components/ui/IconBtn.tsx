import { Pressable } from "react-native";
import { Icon } from "./Icon";
import { cn } from "@/utils/cn";

export const IconBtn = ({ icon, label, onClick, dark }: { icon: string; label: string; onClick?: () => void; dark?: boolean }) => (
  <Pressable aria-label={label} onClick={onClick} className={cn('size-11 rounded-full grid place-items-center active:scale-95', dark ? 'bg-white/15 text-white' : 'bg-white border border-line text-ink')}>
    <Icon name={icon} size={20} />
  </Pressable>
)