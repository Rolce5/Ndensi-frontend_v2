import React from 'react';
import { Text, View } from 'react-native';

import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';

type TimelineStep = {
  label: string;
  sub?: string;
  state: 'done' | 'now' | 'todo' | 'bad';
};

type TimelineProps = {
  steps: TimelineStep[];
};

export function Timeline({ steps }: TimelineProps) {
  return (
    <View>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <View
            key={`${step.label}-${index}`}
            className={cn(
              'relative flex-row gap-3',
              !isLast && 'pb-5',
            )}
          >
            {/* Connecting line */}
            {!isLast && (
              <View
                className={cn(
                  'absolute left-[11px] top-6 bottom-0 w-0.5',
                  step.state === 'done' ? 'bg-leaf' : 'bg-line',
                )}
              />
            )}

            {/* Step indicator */}
            <View
              className={cn(
                'z-10 h-6 w-6 shrink-0 items-center justify-center rounded-full',
                step.state === 'done' && 'bg-leaf',
                step.state === 'now' && 'border-[3px] border-aqua bg-white',
                step.state === 'bad' && 'bg-bad',
                step.state === 'todo' && 'border-2 border-line bg-white',
              )}
            >
              {step.state === 'done' && (
                <Icon name="check" size={14} color="#FFFFFF" />
              )}

              {step.state === 'bad' && (
                <Icon name="x" size={14} color="#FFFFFF" />
              )}
            </View>

            {/* Step content */}
            <View className="-mt-0.5 flex-1">
              <Text
                className={cn(
                  'text-[15px] font-medium text-ink',
                  step.state === 'todo' && 'text-mute',
                )}
              >
                {step.label}
              </Text>

              {step.sub ? (
                <Text className="mt-0.5 text-[13px] text-mute">
                  {step.sub}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}