import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";

export const Bars = ({ data, tone = 'water', h = 96 }: { data: { l: string; v: number }[]; tone?: Tone; h?: number }) => {
  const max = Math.max(...data.map((d) => d.v))
  return (
    <div className="flex items-end gap-2" style={{ height: h + 22 }} role="img" aria-label="chart">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1 justify-end h-full">
          <div className={cn('w-full rounded-t-md', toneCls[tone].bg, i === data.length - 1 ? '' : 'opacity-60')} style={{ height: Math.max(4, (d.v / max) * h) }} />
          <span className="text-[11px] text-mute">{d.l}</span>
        </div>
      ))}
    </div>
  )
}
