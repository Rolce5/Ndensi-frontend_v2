import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Alert } from "@/components/ui/Alert";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import Lines from "@/components/ui/Lines";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { getApiErrorMessage } from "@/libs/client";
import { fmt } from "@/utils/formatAmount";
import { UNIT_EN } from "@/utils/utils";
import { useEffect, useState } from "react";
import { useListing } from "../hooks/useListing";
import { useWasteRequest } from "../hooks/useWasteRequest";
import { useRejectWasteRequest } from "../hooks/useRejectWasteRequest";
import { useAcceptRequest } from "../hooks/useAcceptRequest";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { View, Text } from "react-native";
import { Toast } from "@/components/ui/feedback/Toast";
import type { components } from "@/generated/schema";

export default function WasteRequestDetail() {
  const { listingId, requestId } = useLocalSearchParams<{
    listingId: string;
    requestId: string;
  }>();
  const { t } = useTranslation();

  const { listing } = useListing(listingId);
  const { request } = useWasteRequest(requestId);


  const { acceptRequest, isLoading: isAccepting } = useAcceptRequest();
  const { rejectRequest, isLoading: isRejecting } = useRejectWasteRequest();
  const [acc, setAcc] = useState(false);
  const [rej, setRej] = useState(false);
  const [navigateBackAfterToast, setNavigateBackAfterToast] = useState(false);
  const requestedQuantity = request?.quantity?.amount;
  const availableQuantity = listing?.quantity?.available ?? 0;
  const over =
    requestedQuantity !== undefined && requestedQuantity > availableQuantity;
  const canRequestListing = (
    wasteListing?: components["schemas"]["WasteListingResponse"],
  ) =>
    (wasteListing?.quantity?.available ?? 0) > 0 &&
    (wasteListing?.status === "OPEN" ||
      wasteListing?.status === "PARTIALLY_FULFILLED");
  const transactionId = request?.transaction?.id;
  const unit = request?.quantity?.unit ?? listing?.quantity?.unit;
  const unitLabel = unit ? t(UNIT_EN[unit] ?? unit) : "";

  const handleAcceptRequest = async () => {
    try {
      await acceptRequest(requestId);
      setAcc(false);
      <Toast message="Request accepted successfully." kind="success" />;

      setNavigateBackAfterToast(true);
    } catch (acceptError) {
      setAcc(false);
      <Toast
        message={
          getApiErrorMessage(acceptError, t("Unable to accept the request."))
            .message
        }
        kind="error"
      />;

      setNavigateBackAfterToast(false);
    }
  };

  const handleRejectRequest = async () => {
    try {
      await rejectRequest(requestId);
      setRej(false);
      <Toast message="Request rejected successfully." kind="success" />;

      setNavigateBackAfterToast(true);
    } catch (rejectError) {
      setRej(false);
      <Toast
        message={
          getApiErrorMessage(rejectError, t("Unable to reject the request."))
            .message
        }
        kind="error"
      />;

      setNavigateBackAfterToast(false);
    }
  };

  return (
    <View className="flex-1">
      <Screen
        title={t("Request details")}
        right={<Status s={request?.status ?? ""} />}
        footer={
          request?.status === "PENDING" ? (
            <View className="flex gap-3">
              <Button
                variant="danger"
                tone="neutral"
                disabled={isAccepting || isRejecting}
                loading={isRejecting}
                onPress={() => setRej(true)}
              >
                {t("Reject")}
              </Button>
              <Button
                disabled={
                  isAccepting ||
                  isRejecting ||
                  over ||
                  !canRequestListing(listing)
                }
                loading={isAccepting}
                icon="Check"
                onPress={() => setAcc(true)}
              >
                {t("Accept")}
              </Button>
            </View>
          ) : transactionId ? (
            <Button
              onPress={() =>
                router.push({
                  pathname:
                    "/(app)/(customer)/(tabs)/waste/listings/[listingId]/transactions/[transactionId]",
                  params: {
                    listingId,
                    transactionId,
                  },
                })
              }
            >
              {t("Coordinate collection")}
            </Button>
          ) : undefined
        }
      >
        <View className="bg-white rounded-2xl border border-line p-4">
          <Row
            lead={
              <Avatar
                name={request?.requester?.displayName ?? ""}
                tone="waste"
              />
            }
            title={request?.requester?.displayName ?? ""}
            sub={t("Verified recycler")}
          />
          <Text className="mt-3 text-sm bg-paper rounded-xl p-3 text-mute">
            &quot;{request?.message}&quot;
          </Text>
        </View>
        <Section title={t("Request")}>
          <View className="bg-white rounded-2xl border border-line p-4">
            <Lines
              rows={[
                [t("Listing"), listing?.title ?? "-"],
                [
                  t("Requested"),
                  requestedQuantity !== undefined
                    ? `${requestedQuantity} ${unitLabel}`
                    : "-",
                ],
                [
                  t("Still available"),
                  listing?.quantity?.available !== undefined
                    ? `${listing.quantity.available} ${unitLabel}`
                    : "-",
                ],
                [
                  t("Estimated value"),
                  listing?.transactionMode === "SALE"
                    ? listing.pricing?.unitPrice !== undefined &&
                      requestedQuantity !== undefined
                      ? fmt(listing.pricing.unitPrice * requestedQuantity)
                      : "-"
                    : listing?.transactionMode === "FREE"
                      ? t("Free")
                      : listing?.pricing?.collectionFee !== undefined
                        ? fmt(listing.pricing.collectionFee)
                        : "-",
                ],
              ]}
            />
          </View>
        </Section>
        {over && (
          <View className="mt-3">
            <Alert kind="error" title={t("Not enough quantity")}>
              {t("The requested quantity exceeds what is available.")}
            </Alert>
          </View>
        )}
        <Dialog
          open={acc}
          icon="CheckCircle2"
          title={t("Accept this request?")}
          body={t("A transaction is created and set to pending fulfilment.")}
          confirm={t("Accept")}
          onCancel={() => setAcc(false)}
          onConfirm={handleAcceptRequest}
        />
        <Dialog
          open={rej}
          danger
          icon="XCircle"
          title={t("Reject this request?")}
          body={t("The requester will be notified.")}
          confirm={t("Reject")}
          onCancel={() => setRej(false)}
          onConfirm={handleRejectRequest}
        />
      </Screen>
    </View>
  );
}
