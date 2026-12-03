import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import Lines from "@/components/ui/Lines";
import { Radios } from "@/components/ui/Radios";
import { Status } from "@/components/ui/Status";
import { TextBtn } from "@/components/ui/TextBtn";
import { Timeline } from "@/components/ui/Timeline";
import { fmt } from "@/utils/formatAmount";
import { UNIT_EN } from "@/utils/utils";
import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useWasteTransaction } from "../hooks/useWasteTransaction";
import { View, Text } from "react-native";
import { useListing } from "../hooks/useListing";
import { JOBS } from "../../orders/data";
import { useTranslation } from "react-i18next";


const role = "RECYCLER";
export default function WasteTransactionDetailsScreen() {
     const { listingId, transactionId } = useLocalSearchParams<{
  listingId: string;
  transactionId: string;
}>();
      const { wasteTransaction } = useWasteTransaction(transactionId);

        const { listing, isLoading, isError, error, refetch } = useListing(listingId);
      
      
    
  const {
    t
  } = useTranslation();
  const [done, setDone] = useState(false);
  const [ask, setAsk] = useState(false);
  const [mode, setMode] = useState("self");
  const jb = JOBS.find((j) => j.txId === wasteTransaction?.id);
  const delivered = jb && ["DELIVERED", "COMPLETED"].includes(jb.status);
  const recv = role === "RECYCLER" || role === "PROCESSOR";

  const handleSendJob = () => {
                //   guard("job", () => {
                //     addJob({
                //       type: "WASTE_PICKUP",
                //       from: listing?.location ?? x.title,
                //       to: recv
                //         ? t("Recipient location (demo)")
                //         : x.counterparty,
                //       qty: x.qty,
                //       unit: x.unit,
                //       status: "OFFERED",
                //       fee: 3500,
                //       km: 5,
                //       offered: true,
                //       code: "6" + x.id.slice(-3),
                //       txId: x.id,
                //     });
                //     say(t("Job offered to transporters"));
                //   })
                
  }

  const handleConfirmWasteTransaction = () => {
    // guard("receipt", () => {
    //   completeWasteTx(wasteTransaction?.id);
    //   setAsk(false);
    // });
  }
  return (
    <Screen
      title={t("Transaction")}
      sub={wasteTransaction?.transactionReference.toUpperCase()}
      right={<Status s={ wasteTransaction?.status} />}
    >
      <View className="bg-white rounded-2xl border border-line p-4">
        <Lines
          rows={[
            // [t("Material"), wasteTransaction.],
            [t("Counterparty"), wasteTransaction?.recipient?.displayName],
            [t("Quantity"), `${wasteTransaction?.quantity?.amount} ${t(UNIT_EN[wasteTransaction?.quantity?.unit])}`],
            [
              t("Type"),
              t(
                wasteTransaction?.transactionMode === "SALE"
                  ? "Sale"
                  : wasteTransaction?.transactionMode === "FREE"
                    ? "Free"
                    : "Collection service",
              ),
            ],
          ]}
          total={wasteTransaction?.pricing?.materialAmount ? fmt(wasteTransaction?.pricing?.materialAmount) : t("Free")}
          totalLabel={t("Amount")}
        />
      </View>
      <Section title={t("Timeline")}>
        <View className="bg-white rounded-2xl border border-line p-4">
          <Timeline
            steps={[
              { label: t("Request accepted"), state: "done" },
              {
                label: t("Pickup coordinated"),
                state: wasteTransaction?.status === "COMPLETED" || jb ? "done" : "now",
              },
              {
                label: t("Receipt confirmed"),
                state: wasteTransaction?.status === "COMPLETED" ? "done" : "todo",
              },
            ]}
          />
        </View>
      </Section>
      {wasteTransaction?.status === "PENDING_FULFILLMENT" && (
        <Section title={t("Collection coordination")}>
          {!jb && (
            <Radios
              value={mode}
              onChange={setMode}
              options={[
                {
                  id: "self",
                  icon: "User",
                  label: recv
                    ? t("I will collect it myself")
                    : t("Recipient collects it"),
                  sub: t("Agree on a time by phone"),
                },
                {
                  id: "tr",
                  icon: "Truck",
                  label: t("Request a transporter"),
                  sub: t("Creates a simulated pickup job"),
                },
              ]}
            />
          )}
          {mode === "tr" && !jb && (
            <View className="mt-3">
              <Button
                variant="secondary"
                icon="Send"
                onPress={handleSendJob}
              >
                {t("Send job to transporters")}
              </Button>
            </View>
          )}
          {jb && (
            <View className="mt-3">
              <Alert kind="info" title={t("Transporter job")}>
                <Status s={jb.status} />
              </Alert>
            </View>
          )}
          {recv && (
            <View className="mt-4">
              <Button
                disabled={jb ? !delivered : mode === "tr"}
                icon="PackageCheck"
                onPress={() => setAsk(true)}
              >
                {t("Confirm receipt")}
              </Button>
            </View>
          )}
          {!recv && (
            <Text className="text-[13px] text-mute mt-3">
              {t("The recipient confirms receipt to complete the transaction.")}
            </Text>
          )}
          {!recv && (!jb || delivered) && (
            <View className="mt-2">
              <Button variant="secondary" small onPress={() => setAsk(true)}>
                {t("Prototype: simulate receipt confirmed")}
              </Button>
            </View>
          )}
        </Section>
      )}
      {wasteTransaction?.status === "COMPLETED" && (
        <View className="mt-4">
          <Alert kind="success" title={t("Transaction completed")}>
            {t("Material received and confirmed.")}
          </Alert>
        </View>
      )}
      <Dialog
        open={ask}
        icon="PackageCheck"
        title={t("Confirm you received the material?")}
        body={t("This completes the transaction.")}
        confirm={t("Yes, confirm receipt")}
        onCancel={() => setAsk(false)}
        onConfirm={handleConfirmWasteTransaction}
      />
      <View className="mt-3">
        <View className="mt-2">
          <TextBtn
            onPress={() =>
              router.push({ pathname: "/(app)/(customer)/complaints/create", params: {
                subject: wasteTransaction?.transactionReference?.toUpperCase(),
                subjectId: wasteTransaction?.transactionReference,
                subjectType: "WASTE_TRANSACTION",
              }})
            }
          >
            {t("Report a problem")}
          </TextBtn>
        </View>
      </View>
    </Screen>
  );
}
