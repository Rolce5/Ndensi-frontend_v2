import { Text, View } from "react-native";

const Lines = ({ rows, total, totalLabel }: { rows: [string, string][]; total?: string; totalLabel?: string }) => (
  <View className="text-[15px]">
    {rows.map(([a, b], i) => <View key={i} className="flex-row justify-between py-1.5"><Text className="text-mute">{a}</Text><Text className="font-medium">{b}</Text></View>)}
    {total && <View className="flex-row justify-between pt-3 mt-1 border-t border-dashed border-line"><Text className="font-semibold">{totalLabel}</Text><Text className="font-head font-semibold text-lg">{total}</Text></View>}
  </View>
)

export default Lines