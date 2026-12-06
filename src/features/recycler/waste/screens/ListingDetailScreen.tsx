import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Empty } from "@/components/ui/feedback";
import { Icon } from "@/components/ui/Icon";
import Lines from "@/components/ui/Lines";
import { List } from "@/components/ui/List";
import { ModeTag } from "@/components/ui/ModeTag";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { catIcon, catName, num, priceLabel, UNIT_EN } from "@/utils/utils";
import { useState } from "react";
import { useWasteListing } from "../hooks/useWasteListing";
import { useTranslation } from "react-i18next";
import { router, useLocalSearchParams } from "expo-router";
import { FlowLoader } from "@/components/ui/FlowLoader";
import { Text, View } from "react-native";
import { useMyWasteListingRequests } from "../hooks/useMyWasteListingRequests";
import { MapView } from "@/components/map";

export default function ListingDetail() {
   const { id } = useLocalSearchParams<{ id: string }>();
    const { t } = useTranslation();
  
    const { wasteListing, isLoading, isError } = useWasteListing(id ?? null);
    const { listingRequests, isLoading: loadingRequestListings, isError: isRequestListingsError } = useMyWasteListingRequests(id ?? null);
//   const manage = l.mine && (role === "CUSTOMER" || role === "WASTE_PRODUCER");
//   const reqs = wasteReqs.filter((r) => r.listingId === l.id && !r.mine);
//   const [close, setClose] = useState(false);
  
   if (isLoading) {
  return <FlowLoader full />;
}

  if (isError || !wasteListing) {
    return <Text>Unable to load waste listing details.</Text>;
  }

    const pct = Math.round(((wasteListing?.quantity?.total - wasteListing?.quantity?.available) / wasteListing?.quantity?.total) * 100);

  return (
    <Screen title={t("Listing details")} right={<Status s={wasteListing.status} />}>
      <View className="flex-row items-start gap-3">
        <View className="size-14 rounded-2xl bg-leaf-soft text-leaf justify-center items-center">
          <Icon name={catIcon(wasteListing.category?.name)} size={26} />
        </View>
        <View>
          <Text className="font-head font-semibold text-xl leading-6">
            {wasteListing.title}
          </Text>
          <Text className="text-sm text-mute mt-1">{t(catName(wasteListing.category?.name))}</Text>
        </View>
      </View>
      <View className="flex-row gap-2 mt-3">
        <ModeTag m={wasteListing.transactionMode} />
      </View>
      <View className="bg-white rounded-2xl border border-line p-4 mt-4">
        <Lines
          rows={[
            [t("Total quantity"), `${num(wasteListing.quantity?.total)} ${t(UNIT_EN[wasteListing.quantity?.unit])}`],
            [t("Still available"), `${num(wasteListing.quantity?.available)} ${t(UNIT_EN[wasteListing.quantity?.unit])}`],
            // [t("Condition"), t(l.condition)],
            [t("Price"), priceLabel(wasteListing, t)],
            [t("Pickup required"), wasteListing.pickupRequired ? t("Yes") : t("No")],
          ]}
        />
        {pct > 0 && (
          <View className="mt-2 h-2 bg-line rounded-full overflow-hidden">
            <View className="h-full bg-leaf" style={{ width: pct + "%" }} />
          </View>
        )}
      </View>
      {wasteListing.description && (
        <Text className="text-sm text-mute mt-3 whitespace-pre-wrap break-words">
          {wasteListing.description.replace(/^Condition: .*\n?/, "")}
        </Text>
      )}
      {/* {wasteListing.media?.map((image) => (
        <img
          key={image.id}
          className="mt-3 w-full max-h-48 rounded-xl object-contain bg-white"
          src={image.url}
          alt={image.originalFilename}
        />
      ))} */}
      <Section title={t("Pickup location")}>
        <View className="rounded-2xl overflow-hidden border border-line">
         

          <MapView
  height={160}
  showControls={false}
  showUserLocation={false}
  markers={[
    {
      id: wasteListing.id,
      coordinate: {
        latitude: wasteListing.location?.latitude,
        longitude: wasteListing.location?.longitude,
      },
      kind: 'collection',
      title: wasteListing.title,
      description: wasteListing.location,
    //   description: `${wasteListing.location?.city+","+wasteListing.location?.region+","+wasteListing.location?.country}`,
    },
  ]}
/>
        </View>
      </Section>
      {/* {manage && (
        <Section title={t("Requests")}>
          {listingRequests.length === 0 ? (
            <View className="bg-white rounded-2xl border border-line">
              <Empty icon="Inbox" title={t("No incoming requests")} />
            </View>
          ) : (
            <List>
              {listingRequests.map((r) => (
                <Row
                  key={r.id}
                  icon="Inbox"
                  title={r.requester}
                  sub={`${r.qty} ${t(UNIT_EN[l.unit])}`}
                  trailing={<Status s={r.status} />}
                  onPress={() => router.push({pathname: "w.request", params:{ id: r.id }})}
                //   chevron={false}
                />
              ))}
            </List>
          )}
        </Section>
      )} */}
      {/* {manage && (
        <View className="mt-5 flex gap-2">
          {["OPEN", "PARTIALLY_FULFILLED", "PAUSED"].includes(wasteListing.status) && (
            <Button
              variant="secondary"
              icon="Pencil"
              onPress={() => go("w.create", { id: wasteListing.id })}
            >
              {t("Edit listing")}
            </Button>
          )}
          {wasteListing.status === "OPEN" || wasteListing.status === "PARTIALLY_FULFILLED" ? (
            <Button
              variant="secondary"
              icon="Pause"
              onPress={() =>
                guard("pause-listing", () =>
                  setListing(wasteListing.id, { status: "PAUSED" }),
                )
              }
            >
              {t("Pause listing")}
            </Button>
          ) : wasteListing.status === "PAUSED" ? (
            <Button
              icon="Play"
              onPress={() =>
                guard("resume-listing", () =>
                  setListing(wasteListing.id, {
                    status:
                      wasteListing.quantity?.available <= 0
                        ? "FULFILLED"
                        : wasteListing.quantity?.available < wasteListing.quantity?.total
                          ? "PARTIALLY_FULFILLED"
                          : "OPEN",
                  }),
                )
              }
            >
              {t("Resume listing")}
            </Button>
          ) : null}
          {wasteListing.status !== "CLOSED" && wasteListing.status !== "FULFILLED" && (
            <Button
              variant="danger"
              tone="waste"
              icon="Lock"
              onPress={() => setClose(true)}
            >
              {t("Close listing")}
            </Button>
          )}
        </View>
      )} */}
    
          <View className="mt-5">
            <Button
              icon="HandHeart"
              onPress={() => router.push({pathname:"/(app)/(recycler)/(tabs)/requests/create", params:{ id: wasteListing.id }})}
            >
              {t("Request material")}
            </Button>
          </View>
{/*         
      <Dialog
        open={close}
        danger
        icon="Lock"
        title={t("Close this listing?")}
        body={t("It will no longer receive requests.")}
        confirm={t("Close listing")}
        onCancel={() => setClose(false)}
        onConfirm={() =>
          guard("close-listing", () => {
            setListing(l.id, { status: "CLOSED" });
            setClose(false);
          })
        }
      /> */}
    </Screen>
  );
}
