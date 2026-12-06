import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Confirmed } from "@/components/ui/Confirmed";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";

export default function RequestDone() {
       const { id } = useLocalSearchParams<{ id: string }>();
    
  const { t } = useTranslation();
  return (
    <Screen
      title={null}
      noBack
      footer={
        <>
          <Button onPress={() => router.replace({pathname: "/(app)/(recycler)/(tabs)/requests/[id]", params:{ id: params.id }})}>
            {t("Track request")}
          </Button>
          <Button variant="secondary" onPress={() => router.replace("/(app)/(recycler)/(tabs)")}>
            {t("Back to dashboard")}
          </Button>
        </>
      }
    >
        
      <Confirmed
        title={t("Request submitted")}
        body={t("Your request has been submitted successfully. The listing owner can now review your request.")}
        ref_={id.toUpperCase()}
      />
    </Screen>
  );
}
