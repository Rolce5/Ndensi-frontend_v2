import { Screen } from "@/components/layout/Screen";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { router } from "expo-router";
import { useMyWasteTransactions } from "../hooks/useMyWasteTransactions";
import { formatDate } from "@/utils/formatDate";
import { useActiveContext } from "@/features/workspace/context/ActiveContextProvider";
import { useTranslation } from "react-i18next";

export default function WasteTxs() {
  const { t } = useTranslation();
  const {activeContext} = useActiveContext();

  const { wasteTransactions, isLoading, error, isError, pagination } = useMyWasteTransactions();
  
  const role = activeContext?.role ?? "";
  const prod = role === "WASTE_PRODUCER";
  return (
    <Screen title={t("Transactions")} noBack>
      {isLoading ? (
        <SkeletonList />
      ) : pagination?.totalElements === 0 ? (
        <Empty
          icon="ReceiptText"
          title={t("No transactions yet")}
          body={
            prod
              ? t("Accepted requests appear here.")
              : t("Accepted requests become transactions here.")
          }
        />
      ) : (
        <List>
          {wasteTransactions.map((transaction) => (
            <Row
              key={transaction.id}
              icon="ReceiptText"
              tone="waste"
              title={transaction.listing?.listingId ?? ""}
            //   sub={`${transaction.counterparty} · ${formatDate(transaction.createdAt)}`}
              sub={`"producer display name" · ${formatDate(transaction.createdAt)}`}
              trailing={<Status s={transaction.status} />}
              onPress={() => router.push({pathname:"/(app)/(recycler)/(tabs)/transactions/[id]", params:{ id: transaction.id }})}
            //   chevron={false}
            />
          ))}
        </List>
      )}
    </Screen>
  );
}
