// import React from 'react';
// import { Text, TextInput, View } from 'react-native';
// import { cn } from '@/utils/cn';
// import { Icon } from '@/components/ui/Icon';

// type Props = {
//   value: string;
//   onChange: (value: string) => void;
//   error?: string;
//   label?: string;
//   required?: boolean;
//   disabled?: boolean;
// };

// export function PhoneField({
//   value,
//   onChange,
//   error,
//   label = 'Phone number',
//   required = true,
//   disabled = false,
// }: Props) {
//   const handleChange = (text: string) => {
//     onChange(text.replace(/[^\d ]/g, ''));
//   };

//   return (
//     <View className="mb-4">
//       <Text className="mb-1.5 text-sm font-medium text-ink">
//         {label}
//         {required && <Text className="text-bad"> *</Text>}
//       </Text>

//       <View
//         className={cn(
//           'flex-row items-center overflow-hidden rounded-xl border bg-white',
//           error ? 'border-bad' : 'border-line',
//           disabled && 'opacity-60',
//         )}
//       >
//         {/* Country calling code */}
//         <View className="flex-row items-center border-r border-line bg-paper px-3 min-h-12">
//           <Text className="text-[15px] font-medium text-ink">
//             CM +237
//           </Text>
//         </View>

//         {/* Phone input */}
//         <TextInput
//           value={value}
//           onChangeText={handleChange}
//           placeholder="6 70 12 34 56"
//           placeholderTextColor="#9CA3AF"
//           keyboardType="phone-pad"
//           editable={!disabled}
//           maxLength={12}
//           accessibilityLabel={label}
//           accessibilityState={{ disabled }}
//           className="min-h-12 flex-1 bg-transparent px-3 text-[15px] text-ink"
//         />
//       </View>

//       {error && (
//         <View className="mt-1 flex-row items-center gap-1">
//           <Icon name="AlertCircle" size={14} color="#b83227" />
//           <Text className="text-[13px] text-bad">
//             {error}
//           </Text>
//         </View>
//       )}
//     </View>
//   );
// }

import React, { useMemo, useRef, useCallback } from 'react';
import {
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';

import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';
import { COUNTRIES, Country } from '@/constants/countries';

type Props = {
  value: string;
  onChange: (value: string) => void;
  countryCode: string;
  onCountryChange: (countryCode: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
};

export function PhoneField({
  value,
  onChange,
  countryCode,
  onCountryChange,
  error,
  label = 'Phone number',
  required = true,
  disabled = false,
}: Props) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ['50%', '80%'], []);

  const selectedCountry =
    COUNTRIES.find((country) => country.code === countryCode) ??
    COUNTRIES[0];

  const openSheet = useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const handleCountrySelect = (country: Country) => {
    onCountryChange(country.code);
    closeSheet();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.45}
        pressBehavior="close"
      />
    ),
    [],
  );

  const handleChange = (text: string) => {
    onChange(text.replace(/[^\d ]/g, ''));
  };

  return (
    <View className="mb-4">
      <Text className="mb-1.5 text-sm font-medium text-ink">
        {label}
        {required && <Text className="text-bad"> *</Text>}
      </Text>

      <View
        className={cn(
          'flex-row items-center overflow-hidden rounded-xl border bg-white',
          error ? 'border-bad' : 'border-line',
          disabled && 'opacity-60',
        )}
      >
        {/* Country selector */}
        <Pressable
          onPress={openSheet}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={`Country calling code ${selectedCountry.name} ${selectedCountry.dialCode}`}
          accessibilityHint="Opens country calling code selection"
          className="min-h-12 flex-row items-center gap-1.5 border-r border-line bg-paper px-3"
        >
          <Text className="text-base">
            {selectedCountry.flag}
          </Text>

          <Text className="text-[14px] font-medium text-ink">
            {selectedCountry.dialCode}
          </Text>

          <Icon name="ChevronDown" size={15} color="#5b6b62" />
        </Pressable>

        {/* Phone input */}
        <TextInput
          value={value}
          onChangeText={handleChange}
          placeholder="6 70 12 34 56"
          placeholderTextColor="#9CA3AF"
          keyboardType="phone-pad"
          editable={!disabled}
          maxLength={15}
          accessibilityLabel={label}
          accessibilityState={{ disabled }}
          className="min-h-12 flex-1 bg-transparent px-3 text-[15px] text-ink"
        />
      </View>

      {error && (
        <View className="mt-1 flex-row items-center gap-1">
          <Icon name="AlertCircle" size={14} color="#b83227" />
          <Text className="text-[13px] text-bad">
            {error}
          </Text>
        </View>
      )}

      {/* Country selection bottom sheet */}
      <BottomSheetModal
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={{
          backgroundColor: '#cbd5ce',
          width: 40,
        }}
        backgroundStyle={{
          backgroundColor: '#ffffff',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        }}
      >
        <View className="flex-1 px-5">
          <View className="flex-row items-center justify-between border-b border-line pb-4">
            <View>
              <Text className="text-lg font-semibold text-ink">
                Select country
              </Text>
              <Text className="mt-1 text-sm text-mute">
                Choose your phone country code
              </Text>
            </View>

            <Pressable
              onPress={closeSheet}
              accessibilityRole="button"
              accessibilityLabel="Close country selection"
              hitSlop={10}
              className="rounded-full bg-paper p-2"
            >
              <Icon name="X" size={18} color="#5b6b62" />
            </Pressable>
          </View>

          <BottomSheetScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {COUNTRIES.map((country) => {
              const selected =
                country.code === selectedCountry.code;

              return (
                <Pressable
                  key={country.code}
                  onPress={() => handleCountrySelect(country)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  className="min-h-14 flex-row items-center border-b border-line py-3"
                >
                  <Text className="mr-3 text-xl">
                    {country.flag}
                  </Text>

                  <Text className="flex-1 text-[15px] text-ink">
                    {country.name}
                  </Text>

                  <Text className="mr-3 text-sm text-mute">
                    {country.dialCode}
                  </Text>

                  {selected && (
                    <Icon
                      name="Check"
                      size={20}
                      color="#1f7a4d"
                    />
                  )}
                </Pressable>
              );
            })}
          </BottomSheetScrollView>
        </View>
      </BottomSheetModal>
    </View>
  );
}