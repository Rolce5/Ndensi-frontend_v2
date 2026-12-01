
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
  onPress?: () => void
  lead?: React.ReactNode
  trailing?: React.ReactNode
}

export function Row({
  icon,
  tone = "neutral",
  title,
  sub,
  onPress,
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

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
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