import { CheckCircle2 } from "lucide-react-native";
import { View, Text } from "react-native";

// export const DemoTag = () => { const { t } = useApp(); return <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-warn bg-gold-soft rounded px-1.5 py-0.5"><L.FlaskConical size={11} />{t('Prototype data')}</span> }
export const Confirmed = ({ title, body, children, ref_ }: any) => (
  <View className="flex flex-col items-center text-center pt-10 anim-fade">
    <View className="size-20 rounded-full bg-leaf-soft text-leaf flex-row justify-center items-center mb-5">
      <CheckCircle2 size={44} color="#1f7a4d" />
    </View>
    <Text className="font-head font-semibold text-2xl">{title}</Text>
    <Text className="text-mute mt-2 max-w-[290px] text-center">{body}</Text>
    {ref_ && (
      <Text className="mt-4 px-4 py-2 rounded-lg bg-white border border-dashed border-mute/50 font-mono text-sm ">
        {ref_}
      </Text>
    )}
    <View className="w-full mt-6 text-left">{children}</View>
  </View>
);
