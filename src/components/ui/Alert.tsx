import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

const alertStyle = {
  success: {
    container: "bg-leaf-soft",
    icon: "CheckCircle2",
    color: "#2E7D32",
  },
  warning: {
    container: "bg-warn-soft",
    icon: "AlertTriangle",
    color: "#B7791F",
  },
  error: {
    container: "bg-bad-soft",
    icon: "XCircle",
    color: "#C62828",
  },
  info: {
    container: "bg-aqua-soft",
    icon: "Info",
    color: "#01579B",
  },
} as const;

type AlertProps = {
  kind?: keyof typeof alertStyle;
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
};

export function Alert({
  kind = "info",
  title,
  children,
  action,
}: AlertProps) {
  const style = alertStyle[kind];

  return (
    <View
      className={cn(
        "flex-row items-start gap-3 rounded-xl p-3",
        style.container,
      )}
      accessibilityRole={kind === "error" ? "alert" : "text"}
    >
      <View className="mt-0.5 shrink-0">
        <Icon name={style.icon} size={20} color={style.color} />
      </View>

      <View className="min-w-0 flex-1">
        {title ? (
          <Text className="text-sm font-semibold text-ink">
            {title}
          </Text>
        ) : null}

        {children ? (
          <View className={title ? "mt-0.5" : ""}>
            {typeof children === "string" || typeof children === "number" ? (
              <Text className="text-[13px] leading-5 text-ink/80">
                {children}
              </Text>
            ) : (
              children
            )}
          </View>
        ) : null}

        {action ? (
          <View className="mt-2">
            {action}
          </View>
        ) : null}
      </View>
    </View>
  );
}