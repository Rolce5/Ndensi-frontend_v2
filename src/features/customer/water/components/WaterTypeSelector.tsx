
import React from "react";

import BottomSheetSelect, {
  type SelectOption,
} from "@/components/ui/BottomSheetSelect";
import { WATER_TYPES } from "@/constants/data";

type WaterTypeSelectorProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export function WaterTypeSelector({
  value,
  onChange,
  error,
}: WaterTypeSelectorProps) {
  const options: SelectOption[] = WATER_TYPES.map((waterType) => ({
    id: waterType.id,
    label: waterType.en,
  }));

  return (
    <BottomSheetSelect
      label="Water type"
      value={value}
      options={options}
      onChange={onChange}
      error={error}
      tone="water"
      placeholder="Select water type"
    />
  );
}
