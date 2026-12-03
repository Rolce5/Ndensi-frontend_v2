import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react-native";
import { Text, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";

const CATS = [
  "SERVICE_QUALITY",
  "DELIVERY",
  "PAYMENT",
  "PROVIDER_CONDUCT",
  "TRANSPORTER_CONDUCT",
  "INCORRECT_ITEM_OR_QUANTITY",
  "SAFETY",
  "OTHER",
];

const CAT_EN: Record<string, string> = {
  SERVICE_QUALITY: "Service quality",
  DELIVERY: "Delivery",
  PAYMENT: "Payment",
  PROVIDER_CONDUCT: "Provider conduct",
  TRANSPORTER_CONDUCT: "Transporter conduct",
  INCORRECT_ITEM_OR_QUANTITY: "Incorrect item or quantity",
  SAFETY: "Safety",
  OTHER: "Other",
};

interface ComplaintForm {
  cat: string;
  title: string;
  desc: string;
}

interface ComplaintErrors {
  cat?: string;
  title?: string;
  desc?: string;
}

export default function Complaint() {

  const { subject, subjectId, subjectType } = useLocalSearchParams<{
  subject: string;
  subjectId: string;
  subjectType: string;
}>();

  const { t } = useTranslation();

  const [form, setForm] = useState<ComplaintForm>({
    cat: "",
    title: "",
    desc: "",
  });

  const [errors, setErrors] = useState<ComplaintErrors>({});
  const [done, setDone] = useState(false);

  const updateField = <K extends keyof ComplaintForm>(
    key: K,
    value: ComplaintForm[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));
  };

  const handleSubmit = () => {
    const validationErrors: ComplaintErrors = {};

    if (!form.cat) {
      validationErrors.cat = t("Choose a category");
    }

    if (!form.title.trim()) {
      validationErrors.title = t("Title is required");
    }

    if (form.desc.trim().length < 10) {
      validationErrors.desc = t(
        "Describe the problem (at least 10 characters)",
      );
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // TODO: Submit complaint using your complaint API mutation.
    // Include form.cat, form.title, form.desc and subject.

    setDone(true);
  };

  if (done) {
    return (
      <Screen title={t("Complaint")} noBack>
        <View className="flex-1 items-center justify-center px-4 py-12">
          <View className="mb-4 size-16 items-center justify-center rounded-full bg-leaf-soft">
            <CheckCircle2
              size={36}
              color="#1B5E20"
              strokeWidth={2}
            />
          </View>

          <Text className="font-head text-xl font-semibold text-ink">
            {t("Complaint submitted")}
          </Text>

          <Text className="mt-2 max-w-[280px] text-center text-sm leading-6 text-mute">
            {t(
              "Our support team will review it. You will be notified of updates.",
            )}
          </Text>

          <View className="mt-5 w-full max-w-[240px] rounded-xl border border-line bg-white p-3">
            <Text className="text-center text-xs text-mute">
              {t("Reference")}
            </Text>

            <Text className="mt-1 text-center font-mono text-base font-bold text-ink">
              CP-1087
            </Text>
          </View>

          <View className="mt-6 w-full">
            <Button onPress={() => router.back()}>
              {t("Done")}
            </Button>
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen
      title={t("Report a problem")}
      sub={subject ? String(subject) : undefined}
      footer={
        <Button onPress={handleSubmit}>
          {t("Submit complaint")}
        </Button>
      }
    >
      {/* Category bottom sheet selector */}

      <Select
        label={t("Category")}
        value={form.cat}
        onChange={(value: string) => updateField("cat", value)}
        error={errors.cat}
        options={CATS.map((category) => ({
          id: category,
          label: t(CAT_EN[category]),
        }))}
      />

      {/* Complaint title */}

      <Field
        label={t("Title")}
        value={form.title}
        onChange={(value) => updateField("title", value)}
        error={errors.title}
        placeholder={t("Briefly describe the problem")}
        required
      />

      {/* Complaint description */}

      <Field
        label={t("Description")}
        value={form.desc}
        onChange={(value) => updateField("desc", value)}
        error={errors.desc}
        placeholder={t("Provide more details about the problem...")}
        multiline
        required
      />
    </Screen>
  );
}