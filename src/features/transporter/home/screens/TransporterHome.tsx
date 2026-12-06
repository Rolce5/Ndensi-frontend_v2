import { Hero } from "@/components/layout/Hero";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Alert } from "@/components/ui/Alert";
import { Empty } from "@/components/ui/feedback";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Stat } from "@/components/ui/Stat";
import { Status } from "@/components/ui/Status";
import { TextBtn } from "@/components/ui/TextBtn";
import { WorkspaceBar } from "@/features/workspace";
import { cn } from "@/utils/cn";
import { fmt } from "@/utils/formatAmount";
import { ChevronRight, Navigation, Truck } from "lucide-react-native";
import { View, Text } from "react-native";

export default function TransporterHome() {
  const { t, avail, setAvail, jobs, go, tab, say, guard } = useApp();
  const offers = jobs.filter((j) => j.offered);
  const active = jobs.filter((j) =>
    ["ACCEPTED", "PICKED_UP", "IN_TRANSIT", "DELIVERED"].includes(j.status),
  );
  return (
    <Screen title={null} pad={false}>
      <View className="px-4 pb-6">
        <WorkspaceBar />
        <Hero tone="gold" className="mt-4">
          <View className="flex items-center justify-between">
            <View>
              <Text className="text-white/70 text-sm">
                {avail ? t("You are available") : t("You are offline")}
              </Text>
              <Text className="font-head font-semibold text-xl mt-1">
                {avail ? t("Receiving job offers") : t("Not receiving jobs")}
              </Text>
            </View>
            <button
              role="switch"
              aria-checked={avail}
              aria-label={t("Availability")}
              onPress={() =>
                guard("avail", () => {
                  setAvail(!avail);
                  say(
                    !avail
                      ? t("You are now available")
                      : t("You are now offline"),
                  );
                })
              }
              className={cn(
                "w-16 h-9 rounded-full p-1 transition",
                avail ? "bg-leaf" : "bg-white/30",
              )}
            >
              <span
                className={cx(
                  "block size-7 rounded-full bg-white transition",
                  avail && "translate-x-7",
                )}
              />
            </button>
          </View>
          <Text className="text-xs text-white/60 mt-3 flex items-center gap-1">
            <Truck size={13} />
            Toyota Hilux · LT-482-AB · 1 t
          </Text>
        </Hero>
        {active.length > 0 && (
          <button
            onPress={() => tab("t.active")}
            className="mt-4 w-full rounded-2xl bg-gold-soft border border-gold p-4 text-left flex items-center gap-3"
          >
            <Navigation className="text-warn" />
            <span className="flex-1">
              <span className="block font-semibold">{t("Active job")}</span>
              <span className="block text-[13px] text-mute">
                {t(JT[active[0].type][0])} · <Status s={active[0].status} />
              </span>
            </span>
            <ChevronRight />
          </button>
        )}
        <View className="grid grid-cols-3 gap-3 mt-4">
          <View className="bg-white rounded-2xl border border-line p-3">
            <Stat label={t("Today")} value={fmt(12300)} />
          </View>
          <View className="bg-white rounded-2xl border border-line p-3">
            <Stat label={t("Jobs done")} value="4" />
          </View>
          <View className="bg-white rounded-2xl border border-line p-3">
            <Stat label={t("Offers")} value={String(offers.length)} />
          </View>
        </View>
        <Section
          title={t("Available jobs")}
          action={
            <TextBtn onPress={() => tab("t.jobs")}>{t("See all")}</TextBtn>
          }
        >
          {!avail ? (
            <Alert kind="warning" title={t("You are offline")}>
              {t("Turn availability on to see jobs.")}
            </Alert>
          ) : offers.length === 0 ? (
            <View className="bg-white rounded-2xl border border-line">
              <Empty
                icon="BriefcaseBusiness"
                title={t("No available jobs")}
                body={t("We will notify you when a job is offered nearby.")}
              />
            </View>
          ) : (
            <View className="bg-white rounded-2xl border border-line Viewide-y Viewide-line overflow-hidden">
              {offers.slice(0, 2).map((j) => (
                <JobRow
                  key={j.id}
                  j={j}
                  onPress={() => go("t.job", { id: j.id })}
                />
              ))}
            </View>
          )}
        </Section>
        <View className="mt-4">
          <List>
            <Row
              icon="Truck"
              title={t("My vehicles")}
              onPress={() => go("t.vehicles")}
            />
            <Row
              icon="History"
              title={t("Job history")}
              onPress={() => go("t.earnings")}
            />
          </List>
        </View>
      </View>
    </Screen>
  );
}
