import { Hero } from "@/components/layout/Hero";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Empty } from "@/components/ui/feedback/Empty";
import { Icon } from "@/components/ui/Icon";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { SkeletonList } from "@/components/ui/feedback/SkeletonList";
import { Status } from "@/components/ui/Status";
import { TextBtn } from "@/components/ui/TextBtn";
import { ORDERS, WATER_TYPES } from "@/constants/data";
import { WorkspaceBar } from "@/features/workspace";
import { fmt } from "@/utils/formatAmount";
import { num, UNIT_EN, WATER_ICON } from "@/utils/utils";
import { router } from "expo-router";
import { ChevronRight, Droplets, Recycle } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { useFakeLoad } from "@/hooks/useFakeLoad";

export default function CustomerHome() {
  const { t } = useTranslation();
  const orders = ORDERS.filter((o) => o.customer === "Amina Nkeng");
  const active = orders.filter(
    (o) =>
      o.status === "PENDING_PROVIDER_ACCEPTANCE" ||
      (o.status === "ACCEPTED" && !o.confirmed),
  );
  const loading = useFakeLoad(800);
  return (
    <Screen title={null}>
      <WorkspaceBar />
      <Text className="mt-3 text-mute text-sm">{t("Good morning")},</Text>
      <Text className="font-head font-semibold text-2xl">Amina</Text>
      <Hero tone="water" className="mt-4">
        <Text className="text-white/70 text-sm">{t("Need water today?")}</Text>
        <Text className="font-head font-semibold text-[22px] leading-7 mt-1 text-white max-w-[230px]">
          {t("Compare verified suppliers near you")}
        </Text>
        <Pressable
          onPress={() => router.push("/water")}
          className="mt-4 h-12 flex-row items-center justify-center gap-2 rounded-xl bg-white px-5"
        >
          <Droplets size={18} color="#0E6BA8" />
          <Text className="font-semibold text-aqua-deep">
            {t("Order water")}
          </Text>
        </Pressable>
      </Hero>
      <View className="mt-6 flex-row gap-3">
        <Pressable
          accessibilityRole="button"
          // onPress={orderWater}
          className="min-h-36 flex-1 justify-between rounded-2xl bg-aqua-deep p-4 active:opacity-90"
        >
          <View className="h-10 w-10 items-center justify-center rounded-lg bg-white/15">
            <Droplets
              size={20}
              // color={colors.text.inverse}
            />
          </View>

          <View className="mt-6">
            <Text className="font-heading text-base font-bold text-paper">
              Order Water
            </Text>

            <Text className="mt-1 font-body text-xs leading-5 text-white/80">
              From verified nearby providers
            </Text>
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          className="min-h-36 flex-1 justify-between rounded-2xl bg-leaf p-4 active:opacity-90"
        >
          <View className="h-10 w-10 items-center justify-center rounded-lg bg-white/15">
            <Recycle
              size={20}
              // color={colors.text.inverse}
            />
          </View>

          <View className="mt-6">
            <Text className="font-heading text-base font-bold text-paper">
              Post Waste
            </Text>

            <Text className="mt-1 font-body text-xs leading-5 text-white/80">
              Sell, give or arrange collection
            </Text>
          </View>
        </Pressable>
      </View>
      <Section
        title={t("Active orders")}
        action={
          <TextBtn tone="water" onClick={() => navigateToRoute("c.orders")}>
            {t("See all")}
          </TextBtn>
        }
      >
        {loading ? (
          <SkeletonList n={1} />
        ) : active.length === 0 ? (
          <View className="bg-white rounded-2xl border border-line">
            <Empty
              icon="Droplets"
              title={t("No active orders")}
              body={t("Your next order will appear here.")}
            />
          </View>
        ) : (
          <List>
            {active.slice(0, 2).map((o) => (
              <Row
                key={o.id}
                icon="Droplets"
                tone="water"
                title={`${o.ref} · ${o.provider}`}
                sub={`${num(o.qty)} ${t(UNIT_EN[o.unit])}`}
                trailing={<Status s={o.status} />}
                onPress={() => navigateToRoute("c.order", { id: o.id })}
              />
            ))}
          </List>
        )}
      </Section>
      <Section title={t("Water type")}>
        <View className="flex-row flex-wrap justify-between gap-y-2">
          {WATER_TYPES.slice(0, 6).map((w) => (
            <Pressable
              key={w.id}
              onPress={() => navigateToRoute("water.request", { type: w.id })}
              className="w-[31%] min-h-24 items-center justify-center gap-2 rounded-2xl border border-line bg-white p-2 active:bg-aqua-soft"
            >
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-aqua-soft">
                <Icon name={WATER_ICON[w.id]} color="#0E6BA8" />
              </View>
              <Text className="text-center text-xs font-medium leading-4">
                {t(w.en)}
              </Text>
            </Pressable>
          ))}
        </View>
      </Section>
      <Pressable
        onPress={() => navigateToRoute("c.waste")}
        className="mt-6 w-full flex-row items-center gap-3 rounded-2xl bg-leaf-soft p-4 active:scale-[.99]"
      >
        <View className="h-11 w-11 items-center justify-center rounded-xl bg-leaf">
          <Recycle color="#FFFFFF" />
        </View>
        <View className="flex-1">
          <Text className="block font-semibold text-leaf-deep">
            {t("Have waste to sell or give?")}
          </Text>
          <Text className="block text-[13px] text-leaf-deep/70">
            {t("List it for recyclers and composters.")}
          </Text>
        </View>
        <ChevronRight color="#1F7A4D" />
      </Pressable>
      <Section title={t("Recent")}>
        <List>
          {orders.slice(0, 3).map((o) => (
            <Row
              key={o.id}
              icon="ReceiptText"
              title={`${o.ref} · ${o.provider}`}
              sub={`${fmt(o.total)} · ${o.createdAt}`}
              trailing={<Status s={o.status} />}
              onPress={() => navigateToRoute("c.order", { id: o.id })}
            />
          ))}
        </List>
      </Section>
    </Screen>
  );
}
