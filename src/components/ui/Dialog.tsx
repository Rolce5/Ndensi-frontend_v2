import { cn } from "@/utils/cn"
import { View, Text } from "react-native"
import { Button } from "./Button"
import { Icon } from "./Icon"
import { useTranslation } from "react-i18next"

export function Dialog({ open, title, body, confirm, cancel, onConfirm, onCancel, danger, icon = 'HelpCircle', children }: any) {
  const { t } = useTranslation()
  if (!open) return null
  return (
    <View className="absolute inset-0 z-[60] grid place-items-center p-6 anim-fade" role="alertdialog">
      <View className="absolute inset-0 bg-ink/55" onClick={onCancel} />
      <View className="relative bg-white rounded-3xl p-5 w-full">
        <View className={cn('size-12 rounded-full justify-center items-center mb-3', danger ? 'bg-bad-soft text-bad' : 'bg-aqua-soft text-aqua')}><Icon name={icon} /></View>
        <Text className="font-head font-semibold text-lg">{title}</Text>
        {body && <Text className="text-sm text-mute mt-1">{body}</Text>}
        {children}
        <View className="mt-5 flex gap-2">
          <Button variant={danger ? 'danger' : 'primary'} tone="water" onPress={onConfirm}>{confirm ?? t('Confirm')}</Button>
          <Button variant="secondary" onPress={onCancel}>{cancel ?? t('Cancel')}</Button>
        </View>
      </View>
    </View>
  )
}
