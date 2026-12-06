import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ListingRow } from "@/components/ui/ListingRow";
import { Timeline } from "@/components/ui/Timeline";
import { Status } from "@/components/ui/Status";
import { UNIT_EN } from "@/utils/utils";
import { useWasteRequest } from "../hooks/useWasteRequest";
import { router, useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";
import { useTranslation } from "react-i18next";
import { FlowLoader } from "@/components/ui/FlowLoader";

export default function RecyclerRequestDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();

  const { wasteRequest, isLoading, isError } = useWasteRequest(id ?? null);

  if (isLoading) {
  return <FlowLoader full />;
}

  if (isError || !wasteRequest) {
    return <Text>Unable to load waste request.</Text>;
  }
  return (
    <Screen
      title={t("Request status")}
      right={<Status s={wasteRequest.status} />}
    >
      <View className="bg-white rounded-2xl border border-line overflow-hidden">
        <ListingRow
          l={wasteRequest?.listing}
          // dist
          onPress={() =>
            router.push({
              pathname: "/(app)/(recycler)/listing/[id]",
              params: { id: wasteRequest?.listing?.listingId },
            })
          }
        />
      </View>
      <Section title={t("Progress")}>
        <View className="bg-white rounded-2xl border border-line p-4">
          <Timeline
            steps={[
              {
                label: t("Request sent"),
                sub: `${wasteRequest?.quantity?.amount} ${t(UNIT_EN[wasteRequest?.quantity?.unit ?? ""])}`,
                state: "done",
              },
              {
                label:
                  wasteRequest.status === "REJECTED"
                    ? t("Rejected by producer")
                    : t("Producer accepted"),
                state:
                  wasteRequest.status === "ACCEPTED"
                    ? "done"
                    : wasteRequest.status === "REJECTED"
                      ? "bad"
                      : "now",
              },
              {
                label: t("Coordinate collection"),
                state: wasteRequest?.transaction
                  ? wasteRequest.transaction.status === "COMPLETED"
                    ? "done"
                    : "now"
                  : "todo",
              },
              {
                label: t("Receipt confirmed"),
                state:
                  wasteRequest?.transaction?.status === "COMPLETED"
                    ? "done"
                    : "todo",
              },
            ]}
          />
        </View>
      </Section>
      {wasteRequest.status === "PENDING" && (
        <Section title={t("Prototype controls")}>
          <View className="rounded-2xl border border-dashed border-gold bg-gold-soft/40 p-3">
            <Text className="text-[13px] text-mute mb-2">
              {t(
                "The producer responds in their own workspace. Simulate it here.",
              )}
            </Text>
            <Button
              small
              variant="secondary"
              // disabled={!canRequestListing(l) || r.qty > l.avail}
              // onPress={() =>
              //   guard("demo-accept", () => wasteDecision(r.id, true))
              // }
            >
              {t("Simulate producer accepts")}
            </Button>
          </View>
        </Section>
      )}
      {wasteRequest.transaction && (
        <View className="mt-4">
          <Button
            icon="Truck"
            onPress={() =>
              router.push({
                pathname: "/(app)/(recycler)/(tabs)/transactions/[id]",
                params: { id: wasteRequest?.transaction?.id },
              })
            }
          >
            {t("Coordinate and confirm receipt")}
          </Button>
        </View>
      )}
    </Screen>
  );
}
