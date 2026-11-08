import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";

export const Avatar = ({ name, tone = 'water', size = 40 }: { name: string; tone?: Tone; size?: number }) => (
  <span style={{ width: size, height: size }} className={cn('rounded-full grid place-items-center font-head font-semibold shrink-0 text-sm', toneCls[tone].soft, toneCls[tone].text)}>{name.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span>
)