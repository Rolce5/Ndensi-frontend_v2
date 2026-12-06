import React, { useMemo, useRef, useCallback } from 'react';
import {
  Pressable,
  Text,
  View,
} from 'react-native';

import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';

import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';
import { Tone } from '@/types';
import { toneCls } from '@/theme/tones';

type Option = {
  id: string;
  label: string;
};

type Props = {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  error?: string;
  tone?: Tone;
  placeholder?: string;
  disabled?: boolean;
};

export function Select({
  label,
  value,
  options,
  onChange,
  error,
  tone = 'waste',
  placeholder = 'Select',
  disabled = false,
}: Props) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ['50%', '80%'], []);

  const currentOption = options.find((option) => option.id === value);

  const openSheet = useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const handleSelect = (id: string) => {
    onChange(id);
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

  const tc = toneCls[tone];

  return (
    <View className="mb-4">
      {/* Label */}
      <Text className="mb-1.5 text-sm font-medium text-ink">
        {label}
      </Text>

      {/* Select trigger */}
      <Pressable
        onPress={openSheet}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Opens the selection list"
        accessibilityState={{ disabled }}
        className={cn(
          'min-h-12 w-full flex-row items-center justify-between rounded-xl border bg-white px-3',
          error ? 'border-bad' : 'border-line',
          disabled && 'opacity-50',
        )}
      >
        <Text
          className={cn(
            'text-[15px]',
            currentOption ? 'text-ink' : 'text-mute',
          )}
        >
          {currentOption?.label ?? placeholder}
        </Text>

        <Icon name="ChevronDown" size={18} color="#5b6b62" />
      </Pressable>

      {/* Validation error */}
      {error && (
        <Text className="mt-1 text-[13px] text-bad">
          {error}
        </Text>
      )}

      {/* Gorhom Bottom Sheet */}
      <BottomSheetModal
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
          enableDynamicSizing={false}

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
          {/* Sheet header */}
          <View className="flex-row items-center justify-between border-b border-line pb-4">
            <Text className="text-lg font-semibold text-ink">
              {label}
            </Text>

            <Pressable
              onPress={closeSheet}
              accessibilityRole="button"
              accessibilityLabel="Close selection"
              hitSlop={10}
              className="rounded-full bg-paper p-2"
            >
              <Icon name="X" size={18} color="#5b6b62" />
            </Pressable>
          </View>

          {/* Options */}
          <BottomSheetScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {options.map((option, index) => {
              const selected = option.id === value;

              return (
                <Pressable
                  key={option.id}
                  onPress={() => handleSelect(option.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  className={cn(
                    'min-h-14 flex-row items-center justify-between border-b border-line py-3',
                    index === options.length - 1 && 'border-b-0',
                  )}
                >
                  <Text
                    className={cn(
                      'flex-1 text-[15px]',
                      selected
                        ? 'font-semibold text-ink'
                        : 'text-ink',
                    )}
                  >
                    {option.label}
                  </Text>

                  {selected && (
                    <Icon
                      name="Check"
                      size={20}
                      color={tone === 'water' ? '#0e6ba8' : '#1f7a4d'}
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