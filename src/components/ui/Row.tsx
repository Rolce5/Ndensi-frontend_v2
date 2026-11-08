import { Text, View } from "react-native"
import { Icon } from "./Icon"
import { cn } from "@/utils/cn"
import { toneCls } from "@/theme/tones"
import { Tone } from "@/types"
import { ChevronRight } from "lucide-react-native"

export function Row({ icon, title, sub, right, onClick, tone = 'neutral', chevron = true, lead }: any) {
  const tc = toneCls[tone as Tone]
  const Cmp: any = onClick ? 'button' : 'div'
  return (
    <Cmp onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 text-left min-h-14 active:bg-paper">
      {lead ?? (icon && <View className={cn('size-10 rounded-xl grid place-items-center shrink-0', tc.soft, tc.text)}><Icon name={icon} size={20} /></View>)}
      <View className="flex-1 min-w-0">
        <Text className="block text-[15px] font-medium leading-5 truncate">{title}</Text>
        {sub && <Text className="block text-[13px] text-mute leading-4 mt-0.5 truncate">{sub}</Text>}
      </View>
      {right}
      {onClick && chevron && <ChevronRight size={18} className="text-mute shrink-0" />}
    </Cmp>
  )
}
