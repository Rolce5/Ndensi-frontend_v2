import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {
  forwardRef,
  useMemo,
} from 'react';
import { Text } from 'react-native';

type AppBottomSheetProps = {
  title: string;
  children: React.ReactNode;
  onDismiss?: () => void;
  snapPoints?: (string | number)[];
};

export type BottomSheetRef = BottomSheetModal;

const AppBottomSheet = forwardRef<
  BottomSheetRef,
  AppBottomSheetProps
>(
  (
    {
      title,
      children,
      onDismiss,
      snapPoints,
    },
    ref,
  ) => {
    const defaultSnapPoints = useMemo(
      () => ['45%', '85%'],
      [],
    );

    return (
      <BottomSheetModal
        ref={ref}
        onDismiss={onDismiss}
        snapPoints={snapPoints ?? defaultSnapPoints}
        enableDynamicSizing={false}
        enablePanDownToClose
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
          />
        )}
        backgroundStyle={{
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
        }}
        handleIndicatorStyle={{
          backgroundColor: '#CBD5E1',
          width: 40,
        }}
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
      >
        <BottomSheetView className="flex-1 px-5 pb-8">
          <Text className="mb-5 font-heading text-xl font-semibold text-foreground">
            {title}
          </Text>

          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

AppBottomSheet.displayName = 'AppBottomSheet';

export default AppBottomSheet;