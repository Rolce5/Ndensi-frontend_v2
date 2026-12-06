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
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useMyWasteTransactionDetail } from "../hooks/useMyWasteTransactionDetail";

export function WasteTxDetail({ params }: any) {
  const {
    t,
    completeWasteTx,
    addJob,
    jobs,
    guard,
    role,
    say,
  } = useApp();
     const { id } = useLocalSearchParams<{ id: string }>();
  
      const { transaction, isLoading, isError } = useMyWasteTransactionDetail(id ?? null);
  
  const [done, setDone] = useState(false);
  const [ask, setAsk] = useState(false);
  const [mode, setMode] = useState("self");
  const jb = jobs.find((j) => j.txId === x.id);
  const delivered = jb && ["DELIVERED", "COMPLETED"].includes(jb.status);
  const recv = role === "RECYCLER" || role === "PROCESSOR";

  const handleSendJobToTransporter = () => {

                  guard("job", () => {
                    addJob({
                      type: "WASTE_PICKUP",
                      from: transaction?.listing?.location ?? x.title,
                      to: recv
                        ? t("Recipient location")
                        : transaction?.recipient?.displayName,
                      qty: transaction?.quantity?.amount,
                      unit: transaction?.quantity.unit,
                      status: "OFFERED",
                      fee: 3500,
                      km: 5,
                      offered: true,
                      code: "6" + x.id.slice(-3),
                      txId: transaction.id,
                    });
                    say(t("Job offered to transporters"));
                  })
  }

  const handleConfirmRecieved = () => {
          guard("receipt", () => {
            completeWasteTx(transaction.id);
            setAsk(false);
          })
        
  }
  return (
    <Screen
      title={t("Transaction")}
      sub={transaction?.transactionReference.toUpperCase()}
      right={<Status s={transaction.status} />}
    >
      <div className="bg-white rounded-2xl border border-line p-4">
        <Lines
          rows={[
            [t("Material"), transaction?.listing?.title],
            [t("Counterparty"), transaction?.recipient?.displayName],
            [t("Quantity"), `${transaction?.quantity?.amount} ${t(UNIT_EN[transaction?.quantity?.unit])}`],
            [
              t("Type"),
              t(
                transaction?.transactionMode === "SALE"
                  ? "Sale"
                  : transaction?.transactionMode === "FREE"
                    ? "Free"
                    : "Collection service",
              ),
            ],
          ]}
          total={transaction?.pricing?.materialAmount ? fmt(transaction?.pricing?.materialAmount) : t("Free")}
          totalLabel={t("Amount")}
        />
      </div>
      <Section title={t("Timeline")}>
        <div className="bg-white rounded-2xl border border-line p-4">
          <Timeline
            steps={[
              { label: t("Request accepted"), state: "done" },
              {
                label: t("Pickup coordinated"),
                state: transaction.status === "COMPLETED" || jb ? "done" : "now",
              },
              {
                label: t("Receipt confirmed"),
                state: transaction.status === "COMPLETED" ? "done" : "todo",
              },
            ]}
          />
        </div>
      </Section>
      {transaction.status === "PENDING_FULFILLMENT" && (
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
            <div className="mt-3">
              <Button
                variant="secondary"
                icon="Send"
                onPress={handleSendJobToTransporter}
              >
                {t("Send job to transporters")}
              </Button>
            </div>
          )}
          {jb && (
            <div className="mt-3">
              <Alert kind="info" title={t("Transporter job")}>
                <Status s={jb.status} />
              </Alert>
            </div>
          )}
          {recv && (
            <div className="mt-4">
              <Button
                disabled={jb ? !delivered : mode === "tr"}
                icon="PackageCheck"
                onPress={() => setAsk(true)}
              >
                {t("Confirm receipt")}
              </Button>
            </div>
          )}
          {!recv && (
            <p className="text-[13px] text-mute mt-3">
              {t("The recipient confirms receipt to complete the transaction.")}
            </p>
          )}
          {!recv && (!jb || delivered) && (
            <div className="mt-2">
              <Button variant="secondary" small onPress={() => setAsk(true)}>
                {t("Prototype: simulate receipt confirmed")}
              </Button>
            </div>
          )}
        </Section>
      )}
      {transaction.status === "COMPLETED" && (
        <div className="mt-4">
          <Alert kind="success" title={t("Transaction completed")}>
            {t("Material received and confirmed.")}
          </Alert>
        </div>
      )}
      <Dialog
        open={ask}
        icon="PackageCheck"
        title={t("Confirm you received the material?")}
        body={t("This completes the transaction.")}
        confirm={t("Yes, confirm receipt")}
        onCancel={() => setAsk(false)}
        onConfirm={handleConfirmRecieved}
      />
      <div className="mt-3">
        <div className="mt-2">
          <TextBtn
            onPress={() =>
              router.push({pathname:"/(app)/complaints/create", params:{
                subject: transaction?.id.toUpperCase(),
                subjectId: transaction?.id,
                subjectType: "WASTE_TRANSACTION",
              }})
            }
          >
            {t("Report a problem")}
          </TextBtn>
        </div>
      </div>
    </Screen>
  );
}
