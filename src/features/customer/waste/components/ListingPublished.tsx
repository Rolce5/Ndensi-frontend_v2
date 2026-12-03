import { ArrowRight, CheckCircle2 } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

export type PublishedListing = {
  id?: string;
  title?: string;
  categoryName?: string;
  quantity?: number;
  unit?: string;
};

export function ListingPublished({
  listing,
  onView,
  onDashboard,
}: {
  listing: PublishedListing;
  onView: () => void;
  onDashboard: () => void;
}) {
  const { t } = useTranslation();

  return (
    <View className="items-center px-2 pt-10">
      <View className="size-20 items-center justify-center rounded-full bg-leaf-soft">
        <CheckCircle2 size={44} className="text-leaf" />
      </View>

      <Text className="mt-5 text-center font-head text-2xl font-semibold text-ink">
        {t("Listing published")}
      </Text>
      <Text className="mt-2 max-w-[290px] text-center text-sm text-mute">
        {t("Recyclers nearby can now see and request it.")}
      </Text>

      {listing.id && (
        <Text className="mt-4 rounded-lg border border-dashed border-mute/50 bg-white px-4 py-2 font-mono text-sm text-ink">
          LST-{listing.id.toUpperCase()}
        </Text>
      )}

      <View className="mt-6 w-full overflow-hidden rounded-2xl border border-line bg-white">
        <Pressable
          onPress={onView}
          className="flex-row items-center px-4 py-4"
          accessibilityRole="button"
        >
          <View className="flex-1">
            <Text className="text-base font-semibold text-ink">
              {listing.title}
            </Text>
            {listing.categoryName && (
              <Text className="mt-1 text-xs text-mute">
                {listing.categoryName}
              </Text>
            )}
          </View>
          <ArrowRight size={18} className="text-leaf" />
        </Pressable>
      </View>

      <View className="mt-4 w-full gap-2">
        <Pressable
          onPress={onView}
          className="min-h-12 items-center justify-center rounded-xl bg-leaf px-4"
        >
          <Text className="font-semibold text-white">{t("View listing")}</Text>
        </Pressable>
        <Pressable
          onPress={onDashboard}
          className="min-h-12 items-center justify-center rounded-xl border border-line bg-white px-4"
        >
          <Text className="font-semibold text-ink">
            {t("Back to dashboard")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
