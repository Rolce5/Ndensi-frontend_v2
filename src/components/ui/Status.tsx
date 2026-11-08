import { statusMap } from "@/config/status-config"
import { cn } from "@/utils/cn"
import { useTranslation } from "react-i18next"
import { Icon } from "./Icon"

export const Status = ({ s }: { s: string }) => {
  const { t } = useTranslation()
  const m = statusMap[s] ?? ['bg-line text-mute', 'Circle', s]
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap', m[0])}><Icon name={m[1]} size={13} />{t(m[2])}</span>
}