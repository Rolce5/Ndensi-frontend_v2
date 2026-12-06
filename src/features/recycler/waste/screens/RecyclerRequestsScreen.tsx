import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Empty } from "@/components/ui/feedback";
import { List } from "@/components/ui/List";
import { Row } from "@/components/ui/Row";
import { Status } from "@/components/ui/Status";
import { UNIT_EN } from "@/utils/utils";
import { useMyWasteRequests } from "../hooks/useMyWasteRequests";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

export default function RecyclerRequests() {
  const { t } = useTranslation();

    const {
  wasteRequests,
  pagination,
  isLoading,
  isFetching,
  isError,
  refetch,
} = useMyWasteRequests();
  return (
    <Screen title={t("My requests")} noBack>
      {wasteRequests.length === 0 ? (
        <Empty
          icon="Inbox"
          title={t("No requests yet")}
          body={t("Browse materials and send your first request.")}
          action={
            <Button onPress={() => router.push("/(app)/(recycler)/(tabs)/browse")}>{t("Browse materials")}</Button>
          }
        />
      ) : (
        <List>
          {wasteRequests.map((r) => {
            return (
              <Row
                key={r.id}
                icon="HandHeart"
                tone="waste"
                title={r.listing?.title ?? ""}
                sub={`${r.quantity?.unit} ${t(UNIT_EN[r.quantity?.unit ?? ""])}`}
                trailing={<Status s={r.status} />}
                onPress={() => router.push({pathname :"/(app)/(recycler)/(tabs)/requests/[id]", params:{ id: r.id }})}
                // chevron={false}/
              />
            );
          })}
        </List>
      )}
    </Screen>
  );
}
