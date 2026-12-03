import { Screen } from "@/components/layout/Screen";
import { Empty, SkeletonList } from "@/components/ui/feedback";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";

export default function WasteTxs() {
  const { t, wasteTxs, go, role } = useApp();
  const prod = role === "WASTE_PRODUCER";
  const list = wasteTxs.filter((x) => (prod ? x.mine : !x.mine));
  const loading = useFakeLoad(700);
  return (
    <Screen title={t("Transactions")} noBack>
      {loading ? (
        <SkeletonList />
      ) : list.length === 0 ? (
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
          {list.map((x) => (
            <Row
              key={x.id}
              icon="ReceiptText"
              tone="waste"
              title={x.title}
              sub={`${x.counterparty} · ${x.at}`}
              trailing={<Status s={x.status} />}
              onPress={() => router.push("wtx", { id: x.id })}
            />
          ))}
        </List>
      )}
    </Screen>
  );
}
