import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { List } from "@/components/ui/List";
import { ListingRow } from "@/components/ui/ListingRow";
import { Alert } from "@/components/ui/Alert";
import { Empty } from "@/components/ui/feedback";
import { Row } from "@/components/ui/Row";
import { SearchField } from "@/components/ui/SearchField";
import { Status } from "@/components/ui/Status";
import { TextBtn } from "@/components/ui/TextBtn";
import { WorkspaceBar } from "@/features/workspace/components/WorkspaceBar";
import { router } from "expo-router";
import { Pressable, View, Text } from "react-native";
import { useState } from "react";
import { Stat } from "@/components/ui/Stat";
import { useWasteCategories } from "@/features/customer/waste/hooks/useWasteCategories";
import { useBrowseListings } from "@/features/recycler/waste/hooks/useBrowseListings";
import { catIcon, num, UNIT_EN } from "@/utils/utils";
import { useTranslation } from "react-i18next";
import { useMyWasteRequests } from "../../waste/hooks/useMyWasteRequests";
import { useMyWasteTransactions } from "../../waste/hooks/useMyWasteTransactions";
const BROWSE_ROUTE = "/(app)/(recycler)/(tabs)/browse";


export default function RecyclerHome() {
  const { t } = useTranslation();
  
  const { categories, isError: categoriesError, refetch: refetchCategories } =
    useWasteCategories();

      const {
    wasteRequests,
    pagination,
    isLoading,
    isFetching,
    isError : requestsError,
    refetch,
  } = useMyWasteRequests({
    page: 0,
    size: 1,
  });


const { wasteTransactions: activeTransactions, error: transactionsError, pagination: transactionPagination } = useMyWasteTransactions({
  page: 0,
  size: 3,
  status: 'PENDING_FULFILLMENT',
});


  const {
    listings,
    totalElements,
    isError: listingsError,
    refetch: refetchListings,
  } = useBrowseListings();
  
  const [q, setQ] = useState("");
  const role = "Recycler"

  const near = listings
    .filter(
      (listing) =>
        (listing.status === "OPEN" ||
          listing.status === "PARTIALLY_FULFILLED") &&
        (listing.quantity?.available ?? 0) > 0,
    )
    .slice(0, 3);

  const openBrowse = (params?: { q?: string; cat?: string }) => {
    router.push({
      pathname: BROWSE_ROUTE,
      params: {
        ...(params?.q ? { q: params.q } : {}),
        ...(params?.cat ? { cat: params.cat } : {}),
      },
    });
  };

  return (
    <Screen title={null} pad={false}>
     <WorkspaceBar />
     <View className="px-4 pb-6">
        <Text className="font-head font-semibold text-2xl mt-4">
          {t(role === "PROCESSOR" ? "Processing dashboard" : "Recovery dashboard")}
        </Text>
        <View className="mt-3">
          <SearchField
            value={q}
            onChange={setQ}
            placeholder={t("Search materials")}
          />
        </View>
        {q && (
          <View className="mt-2">
            <Button small tone="waste" onPress={() => openBrowse({ q: q.trim() })}>
              {t("Search")}
            </Button>
          </View>
        )}
        
        <View className="mt-4 flex-row flex-wrap gap-2">
          {categories.flatMap((category) =>
            category.code
              ? [
                  <Pressable
                    key={category.id ?? category.code}
                    onPress={() => openBrowse({ cat: category.code })}
                    accessibilityRole="button"
                    accessibilityLabel={t(category.name ?? category.code)}
                    className="min-h-24 w-[31%] items-center justify-center gap-2 rounded-2xl border border-line bg-white p-2 active:bg-leaf-soft"
                  >
                    <View className="size-10 items-center justify-center rounded-xl bg-leaf-soft">
                      <Icon
                        name={catIcon(category.code)}
                        color="#0F3D2A"
                      />
                    </View>
                    <Text className="text-center text-[11px] font-medium leading-4">
                      {t(category.name ?? category.code)}
                    </Text>
                  </Pressable>,
                ]
              : [],
          )}
        </View>
        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 bg-white rounded-2xl border border-line p-3">
            <Stat
              label={t("'Recovered this month")}
              value="3.4 t"
              tone="waste"
              sub={t('Prototype data')}
            />
          </View>
          <View className="flex-1 bg-white rounded-2xl border border-line p-3">
            <Stat
              label={t("Available listings")}
              value={num(totalElements)}
              tone="waste"
              sub={t("Open for requests")}
            />
          </View>
          <View className="flex-1 bg-white rounded-2xl border border-line p-3">
            <Stat
              label={t("My requests")}
              value={String(pagination?.totalElements)}
              // sub={`${pendingRequests.length} ${t("pending")}`}
            />
          </View>
        </View>
        {(categoriesError || listingsError || requestsError || transactionsError) && (
          <Alert kind="warning" title={t("Some dashboard data is unavailable")}>
            {t("Pull to refresh or try again later.")}
          </Alert>
        )}
        <Section
          title={t("Nearby listings")}
          action={
            <TextBtn onPress={() => openBrowse()} >{t("Browse all")}</TextBtn>
          }
        >
          <View className="overflow-hidden rounded-2xl border border-line bg-white">
            {near.map((listing) => (
              <ListingRow
                key={listing.id}
                l={listing}
                onPress={() => router.push({pathname: '/(app)/(recycler)/listings/[id]', params:{ id: listing.id }})}
               
              />
            ))}
            {near.length === 0 && (
              <Text className="px-4 py-5 text-center text-sm text-mute">
                {t("No nearby listings are available right now.")}
              </Text>
            )}
          </View>
        </Section>
        <Section title={t("Active transactions")}>
          {transactionPagination?.totalElements === 0 ? (
            <Empty
              icon="ReceiptText"
              title={t("None right now.")}
              body={t("Accepted waste requests will appear here as transactions.")}
            />
          ) : (
            <List>
              {activeTransactions.map((transaction) => (
                  <Row
                    key={transaction.id}
                    icon="ReceiptText"
                    tone="waste"
                    title={
                      transaction.transactionReference ??
                      t("Waste transaction")
                    }
                    sub={
                      transaction.quantity?.amount != null
                        ? `${num(transaction.quantity.amount)} ${t(
                            UNIT_EN[transaction.quantity.unit ?? ""] ??
                              transaction.quantity.unit ??
                              "",
                          )}`
                        : t("Transaction in progress")
                    }
                    lead={
                      transaction.status ? (
                        <Status s={transaction.status} />
                      ) : undefined
                    }
                  />
                ))}
            </List>
          )}
        </Section>
      </View>
    </Screen>
  );
}
