import { useRef } from "react";

import { TextInput, View } from "react-native";

const OTP_LENGTH = 6;

interface OtpCodeInputProps {
  value: string;

  onChange: (value: string) => void;

  hasError?: boolean;
}

export function OtpCodeInput({
  value,
  onChange,
  hasError = false,
}: OtpCodeInputProps) {
  const refs = useRef<Array<{ focus: () => void } | null>>([]);

  const digits = Array.from(
    {
      length: OTP_LENGTH,
    },
    (_, index) => value[index] ?? "",
  );

  const updateDigit = (index: number, input: string) => {
    const cleaned = input.replace(/\D/g, "");

    /*
     * Allows pasting the
     * complete OTP.
     */
    if (cleaned.length > 1) {
      const next = cleaned.slice(0, OTP_LENGTH);

      onChange(next);

      const focusIndex = Math.max(0, Math.min(next.length, OTP_LENGTH) - 1);

      refs.current[focusIndex]?.focus();

      return;
    }

    const next = [...digits];

    next[index] = cleaned;

    onChange(next.join(""));

    if (cleaned && index < OTP_LENGTH - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  return (
    <View className="flex-row gap-2">
      {digits.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            refs.current[index] = ref;
          }}
          value={digit}
          onChangeText={(text) => updateDigit(index, text)}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === "Backspace" && !digit && index > 0) {
              refs.current[index - 1]?.focus();
            }
          }}
          maxLength={OTP_LENGTH}
          keyboardType="number-pad"
          inputMode="numeric"
          selectTextOnFocus
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          className={[
            "h-12 flex-1 rounded-md border text-center font-heading text-lg font-bold text-foreground",

            hasError
              ? "border-danger bg-danger/5"
              : "border-border bg-surface",

            hasError ? "" : "focus:border-state-focus",
          ].join(" ")}
          accessibilityLabel={`Digit ${index + 1} of verification code`}
        />
      ))}
    </View>
  );
}
