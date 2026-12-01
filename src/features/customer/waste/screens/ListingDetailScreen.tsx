import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Empty } from "@/components/ui/feedback";
import Lines from "@/components/ui/Lines";
import { ModeTag } from "@/components/ui/ModeTag";
import { Status } from "@/components/ui/Status";
import { num, UNIT_EN } from "@/utils/utils";
import { useState } from "react";
import { View, Text } from "react-native";
import { catIcon, catName, priceLabel } from "../utils/waster.utils";
import { Icon } from "@/components/ui/Icon";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { LISTINGS, WASTE_REQS } from "../data";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { MapCoordinate, MapMarkerData, MapView } from "@/components/map";

const role = "RECYCLER"
export function ListingDetail({ params }: any) {
  const { t } = useTranslation();
  const [listing, setListing] = useState("")
  const l = LISTINGS.find((x) => x.id === params.id)!;
  const reqs = WASTE_REQS.filter((r) => r.listingId === l.id && !r.mine);
  const [close, setClose] = useState(false);
  const pct = Math.round(((l.qty - l.avail) / l.qty) * 100);

    const coordinate: MapCoordinate = {
    latitude: l.x,
    longitude: l.y,
  };

  const markers: MapMarkerData[] = [
    {
      id: l.id,
      coordinate,
      title: l.title,
      description: l.location,
      kind: "collection",
    },
  ];


  if (!l) {
    return (
      <Screen title={t("Listing details")}>
        <Empty
          icon="Package"
          title={t("Listing not found")}
        //   description={t("This listing may have been removed or is unavailable.")}
        />
      </Screen>
    );
  }

  return (
    <Screen title={t("Listing details")} right={<Status s={l.status} />}>
      <View className="flex items-start gap-3">
        <View className="size-14 rounded-2xl bg-leaf-soft text-leaf grid place-items-center">
          <Icon name={catIcon(l.category)} size={26} />
        </View>
        <View>
          <Text className="font-head font-semibold text-xl leading-6">
            {l.title}
          </Text>
          <Text className="text-sm text-mute mt-1">
            {t(catName(l.category))}
          </Text>
        </View>
      </View>
      <View className="flex gap-2 mt-3">
        <ModeTag m={l.mode} />
      </View>
      <View className="bg-white rounded-2xl border border-line p-4 mt-4">
        <Lines
          rows={[
            [t("Total quantity"), `${num(l.qty)} ${t(UNIT_EN[l.unit])}`],
            [t("Still available"), `${num(l.avail)} ${t(UNIT_EN[l.unit])}`],
            [t("Condition"), t(l.condition)],
            [t("Price"), priceLabel(l, t)],
            [t("Pickup required"), l.pickupRequired ? t("Yes") : t("No")],
          ]}
        />
        {pct > 0 && (
          <View className="mt-2 h-2 bg-line rounded-full overflow-hidden">
            <View className="h-full bg-leaf" style={{ width: pct + "%" }} />
          </View>
        )}
      </View>
      {l.desc && <Text className="text-sm text-mute mt-3">{l.desc}</Text>}
      <Section title={t("Pickup location")}>
        <View className="rounded-2xl overflow-hidden border border-line">
          <MapView
            height={220}
            markers={markers}
            initialRegion={{
              ...coordinate,
              latitudeDelta: 0.025,
              longitudeDelta: 0.025,
            }}
            showControls
            showUserLocation
          />
        </View>
      </Section>
      <Section title={t("Requests")}>
        {reqs.length === 0 ? (
          <View className="bg-white rounded-2xl border border-line">
            <Empty icon="Inbox" title={t("No incoming requests")} />
          </View>
        ) : (
          <List>
            {reqs.map((r) => (
              <Row
                key={r.id}
                icon="Inbox"
                title={r.requester}
                sub={`${r.qty} ${t(UNIT_EN[l.unit])}`}
                trailing={<Status s={r.status} />}
                onPress={() => router.push("w.request", { id: r.id })}
                // chevron={false}
              />
            ))}
          </List>
        )}
      </Section>
      {l.mine && (
        <View className="mt-5 space-y-2">
          {l.status === "OPEN" || l.status === "PARTIALLY_FULFILLED" ? (
            <Button
              variant="secondary"
              icon="Pause"
              onPress={() => setListing(l.id, { status: "PAUSED" })}
            >
              {t("Pause listing")}
            </Button>
          ) : l.status === "PAUSED" ? (
            <Button
              icon="Play"
              onPress={() => setListing(l.id, { status: "OPEN" })}
            >
              {t("Resume listing")}
            </Button>
          ) : null}
          {l.status !== "CLOSED" && l.status !== "FULFILLED" && (
            <Button
              variant="dangerSoft"
              icon="Lock"
              onPress={() => setClose(true)}
            >
              {t("Close listing")}
            </Button>
          )}
        </View>
      )}
      {!l.mine &&
        (role === "RECYCLER" || role === "PROCESSOR") &&
        l.status === "OPEN" && (
          <View className="mt-5">
            <Button
              icon="HandHeart"
              onPress={() => router.push("r.apply", { id: l.id })}
            >
              {t("Request material")}
            </Button>
          </View>
        )}
      <Dialog
        open={close}
        danger
        icon="Lock"
        title={t("Close this listing?")}
        body={t("It will no longer receive requests.")}
        confirm={t("Close listing")}
        onCancel={() => setClose(false)}
        onConfirm={() => {
          setListing(l.id, { status: "CLOSED" });
          setClose(false);
        }}
      />
    </Screen>
  );
}
