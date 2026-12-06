import { JT, num, UNIT_EN } from "@/utils/utils";
import { useTranslation } from "react-i18next";

export default function JobRow({ j, onClick }: { j: Job; onClick: () => void }) {
  const { t } = useTranslation()
  const [lbl, ic] = JT[j.type]
  return (
    <button onClick={onClick} className="w-full px-4 py-3 text-left active:bg-paper">
      <div className="flex items-center justify-between"><span className="flex items-center gap-2 font-semibold"><span className={cx('size-8 rounded-lg grid place-items-center', j.type === 'WATER_DELIVERY' ? 'bg-aqua-soft text-aqua' : 'bg-leaf-soft text-leaf')}><Icon name={ic} size={16} /></span>{t(lbl)}</span><span className="font-head font-semibold text-lg">{fmt(j.fee)}</span></div>
      <div className="mt-2 pl-1 space-y-1 text-[13px]"><p className="flex gap-2"><span className="size-2.5 rounded-full bg-leaf mt-1.5 shrink-0" /><span className="truncate">{j.from}</span></p><p className="flex gap-2"><span className="size-2.5 rounded-sm bg-aqua mt-1.5 shrink-0" /><span className="truncate">{j.to}</span></p></div>
      <p className="text-xs text-mute mt-2">{j.km} km · {num(j.qty)} {t(UNIT_EN[j.unit])}</p>
    </button>
  )
}
