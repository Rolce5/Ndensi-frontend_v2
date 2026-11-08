import { Star } from "lucide-react-native";
import { Text } from "react-native";

export const Stars = ({ n, size = 14 }: { n: number; size?: number }) => (
  <Text className="inline-flex gap-0.5" aria-label={`${n}/5`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= Math.round(n) ? 'fill-gold text-gold' : 'text-line'} />)}</Text>
)