import {
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";

import {
  Camera,
  ImagePlus,
  X,
} from "lucide-react-native";

import { useTranslation } from "react-i18next";

type Props = {
  visible: boolean;
  onClose: () => void;
  onCamera: () => void;
  onGallery: () => void;
  disabled?: boolean;
};

export function ImageSourcePicker({
  visible,
  onClose,
  onCamera,
  onGallery,
  disabled = false,
}: Props) {
  const { t } = useTranslation();

  const chooseCamera = () => {
    onClose();
    onCamera();
  };

  const chooseGallery = () => {
    onClose();
    onGallery();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        {/* Backdrop */}
        <Pressable
          onPress={onClose}
          className="absolute inset-0 bg-black/40"
        />

        {/* Modal content */}
        <View className="rounded-t-3xl bg-white px-5 pb-8 pt-5">
          <View className="mb-5 flex-row items-center justify-between">
            <View>
              <Text className="font-head text-lg font-semibold text-ink">
                {t("Add photos")}
              </Text>

              <Text className="mt-1 text-xs text-mute">
                {t("Choose how you want to add your photos")}
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={t("Close")}
              className="h-9 w-9 items-center justify-center rounded-full bg-paper"
            >
              <X size={19} color="#263238" />
            </Pressable>
          </View>

          <View className="flex-row gap-3">
            {/* Camera */}
            <Pressable
              onPress={chooseCamera}
              disabled={disabled}
              className="flex-1 items-center rounded-2xl border border-leaf/20 bg-leaf-soft px-3 py-5"
            >
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-white">
                <Camera size={24} color="#1f7a4d" />
              </View>

              <Text className="mt-3 text-sm font-semibold text-ink">
                {t("Take photo")}
              </Text>

              <Text className="mt-1 text-center text-xs text-mute">
                {t("Open camera")}
              </Text>
            </Pressable>

            {/* Gallery */}
            <Pressable
              onPress={chooseGallery}
              disabled={disabled}
              className="flex-1 items-center rounded-2xl border border-aqua/20 bg-aqua-soft px-3 py-5"
            >
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-white">
                <ImagePlus size={24} color="#0e6ba8" />
              </View>

              <Text className="mt-3 text-sm font-semibold text-ink">
                {t("Gallery")}
              </Text>

              <Text className="mt-1 text-center text-xs text-mute">
                {t("Choose existing photos")}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}