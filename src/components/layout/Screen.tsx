import { Text, View } from "react-native";
import { IconBtn } from "../ui/IconBtn";
import { cn } from "@/utils/cn";

export function Screen({ title, sub, children, footer, right, noBack, tone = 'neutral', onBack, pad = true }: any) {
//   const { back, canBack, t } = useApp()
  return (
    <View className="h-full flex flex-col bg-paper anim-fade">
      {title !== null && (
        <header className="flex items-center gap-2 px-3 pt-3 pb-2 bg-paper shrink-0">
          {/* {canBack && !noBack ? <IconBtn icon="ChevronLeft" label={t('Back')} onClick={onBack ?? back} /> : <span className="w-1" />} */}
          <View className="flex-1 min-w-0 px-1">
            <Text className="font-head font-semibold text-[19px] leading-6 truncate">{title}</Text>
            {sub && <Text className="text-xs text-mute truncate">{sub}</Text>}
          </View>
          {right}
        </header>
      )}
      <View className={cn('flex-1 overflow-y-auto no-scrollbar', pad && 'px-4 pb-6 pt-2')}>{children}</View>
      {footer && <View className="shrink-0 px-4 pt-3 pb-4 bg-white border-t border-line space-y-2">{footer}</View>}
    </View>
  )
}