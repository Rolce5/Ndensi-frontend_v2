import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { useState } from "react";
import { View } from "react-native";

export default function Jobs() {
  const { t, jobs, avail, go, setAvail } = useApp();
  const [f, setF] = useState("ALL");
  const [view, setView] = useState("list");
  const [sel, setSel] = useState<string | null>(null);
  const loading = useFakeLoad(900, f);
  const list = jobs.filter((j) => j.offered && (f === "ALL" || j.type === f));
  const idx: Record<string, [number, number]> = {};
  const mk: MapMarker[] = list.map((j, i) => ({
    id: j.id,
    x: j.route?.from.x ?? 20 + (i % 5) * 15,
    y: j.route?.from.y ?? 28 + (i % 3) * 20,
    kind: "pickup",
    label: t(JT[j.type][0]),
  }));
  const chosen = list.find((j) => j.id === sel);
  return (
    <Screen title={t("Available jobs")} noBack pad={false}>
      <View className="px-4 space-y-3 pb-3">
        <Chips
          tone="gold"
          value={f}
          onChange={setF}
          options={[
            { id: "ALL", label: t("All") },
            { id: "WATER_DELIVERY", label: t("Water delivery") },
            { id: "WASTE_PICKUP", label: t("Waste pickup") },
            { id: "WASTE_DELIVERY", label: t("Waste delivery") },
          ]}
        />
        <Tabs
          value={view}
          onChange={setView}
          options={[
            { id: "list", label: t("List") },
            { id: "map", label: t("Map") },
          ]}
        />
      </View>
      {!avail ? (
        <Empty
          icon="PowerOff"
          title={t("You are offline")}
          body={t("Turn availability on to receive job offers.")}
          action={
            <Button tone="gold" onPress={() => setAvail(true)}>
              {t("Go available")}
            </Button>
          }
        />
      ) : loading ? (
        <View className="px-4">
          <SkeletonList />
        </View>
      ) : list.length === 0 ? (
        <Empty
          icon="BriefcaseBusiness"
          title={t("No available jobs")}
          body={t("New demo offers appear here as orders are accepted.")}
        />
      ) : view === "map" ? (
        <View className="relative">
          <MapView height={420} markers={mk} selected={sel} onSelect={setSel} />
          {chosen && (
            <View className="absolute inset-x-2 bottom-2 z-40 bg-white rounded-2xl shadow-xl">
              <JobRow
                j={chosen}
                onPress={() => go("t.job", { id: chosen.id })}
              />
            </View>
          )}
        </View>
      ) : (
        <View className="px-4 pb-6">
          <View className="bg-white rounded-2xl border border-line Viewide-y Viewide-line overflow-hidden">
            {list.map((j) => (
              <JobRow
                key={j.id}
                j={j}
                onPress={() => go("t.job", { id: j.id })}
              />
            ))}
          </View>
        </View>
      )}
    </Screen>
  );
}
