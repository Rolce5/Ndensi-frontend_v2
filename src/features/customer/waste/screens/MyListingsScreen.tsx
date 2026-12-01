import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Fab } from "@/components/ui/Fab";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import Tabs from "@/components/ui/Tabs";
import { useState } from "react";
import { Listing } from "../types";
import { LISTINGS } from "../data";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ListingRow } from "../components/ListingRow";
import { useFakeLoad } from "@/hooks/useFakeLoad";
import { View } from "react-native";

export default function MyListings() {
  const { t } = useTranslation();
  const [tab, setTab] = useState("open");
  const loading = useFakeLoad(700, tab);
  const mine = LISTINGS.filter((l) => l.mine);
  const f = {
    open: mine.filter(
      (l) => l.status === "OPEN" || l.status === "PARTIALLY_FULFILLED",
    ),
    paused: mine.filter((l) => l.status === "PAUSED"),
    closed: mine.filter(
      (l) => l.status === "FULFILLED" || l.status === "CLOSED",
    ),
  };
  const list = (f as any)[tab] as Listing[];
  return (
    <Screen title={t("My listings")} noBack>
      <Tabs
        value={tab}
        onChange={setTab}
        options={[
          { id: "open", label: t("Open tab"), count: f.open.length },
          { id: "paused", label: t("Paused"), count: f.paused.length },
          { id: "closed", label: t("Closed"), count: f.closed.length },
        ]}
      />
      <View className="mt-4">
        {loading ? (
          <SkeletonList />
        ) : list.length === 0 ? (
          <Empty
            icon="Package"
            title={t("No listings here")}
            action={
              <Button
                onPress={() =>
                  router.push("/(app)/(customer)/(tabs)/waste/create")
                }
              >
                {t("Create listing")}
              </Button>
            }
          />
        ) : (
          <View className="bg-white rounded-2xl border border-line Viewide-y Viewide-line overflow-hidden">
            {list.map((l) => (
              <ListingRow
                key={l.id}
                l={l}
                onPress={() => router.push({pathname :"/(app)/(customer)/(tabs)/waste/[id]", params :{ id: l.id }})}
              />
            ))}
          </View>
        )}
      </View>
      <Fab
        icon="Plus"
        label={t("New listing")}
        onPress={() =>  router.push("/(app)/(customer)/(tabs)/waste/create")}
      />
    </Screen>
  );
}
