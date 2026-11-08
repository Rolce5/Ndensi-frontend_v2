// import { Text, View } from "react-native"
// import { Icon } from "./Icon"
// import { cn } from "@/utils/cn"
// import { toneCls } from "@/theme/tones"
// import { Tone } from "@/types"
// import { ChevronRight } from "lucide-react-native"

// export function Row({ icon, title, sub, right, onClick, tone = 'neutral', chevron = true, lead }: any) {
//   const tc = toneCls[tone as Tone]
//   const Cmp: any = onClick ? 'Pressable' : 'View'
//   return (
//     <Cmp onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 text-left min-h-14 active:bg-paper">
//       {lead ?? (icon && <View className={cn('size-10 rounded-xl grid place-items-center shrink-0', tc.soft, tc.text)}><Icon name={icon} size={20} /></View>)}
//       <View className="flex-1 min-w-0">
//         <Text className="block text-[15px] font-medium leading-5 truncate">{title}</Text>
//         {sub && <Text className="block text-[13px] text-mute leading-4 mt-0.5 truncate">{sub}</Text>}
//       </View>
//       {right}
//       {onClick && chevron && <ChevronRight size={18} className="text-mute shrink-0" />}
//     </Cmp>
//   )
// }

import { Pressable, View, Text } from "react-native"
import { cn } from "@/utils/cn"
import { Icon } from "@/components/ui/Icon"
import { toneCls } from "@/theme/tones"
import { Tone } from "@/types"

type RowProps = {
  icon?: string
  tone?: Tone
  title: string
  sub?: string
  onClick?: () => void
  lead?: React.ReactNode
  trailing?: React.ReactNode
}

export function Row({
  icon,
  tone = "neutral",
  title,
  sub,
  onClick,
  lead,
  trailing,
}: RowProps) {
  const tc = toneCls[tone]

  const content = (
    <>
      {lead ?? (
        icon && (
          <View
            className={cn(
              "size-10 rounded-xl items-center justify-center shrink-0",
              tc.soft,
              tc.text
            )}
          >
            <Icon name={icon} size={20} />
          </View>
        )
      )}

      <View className="flex-1 min-w-0">
        <Text className="text-[15px] font-medium leading-5">
          {title}
        </Text>

        {sub && (
          <Text className="text-sm text-mute mt-0.5">
            {sub}
          </Text>
        )}
      </View>

      {trailing}
    </>
  )

  if (onClick) {
    return (
      <Pressable
        onPress={onClick}
        className="w-full flex-row items-center gap-3 px-4 py-3 min-h-14 active:bg-paper"
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    )
  }

  return (
    <View className="w-full flex-row items-center gap-3 px-4 py-3 min-h-14">
      {content}
    </View>
  )
}