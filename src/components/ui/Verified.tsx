import { BadgeCheck, CircleDashed } from "lucide-react-native";
import { useTranslation } from "react-i18next";

export const Verified = ({ ok }: { ok: boolean }) => {
  const { t } = useTranslation();
  return ok ? (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ok">
      <BadgeCheck size={14} />
      {t("Verified")}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-mute">
      <CircleDashed size={14} />
      {t("Not verified")}
    </span>
  );
};
