import {
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

import {
  ImagePlus,
  X,
} from "lucide-react-native";

import type { ImagePickerAsset } from "expo-image-picker";

import { useTranslation } from "react-i18next";

type Props = {
  images: ImagePickerAsset[];
  onAdd: () => void;
  onRemove: (uri: string) => void;
  maxImages?: number;
  disabled?: boolean;
};

export function ImageUploadGrid({
  images,
  onAdd,
  onRemove,
  maxImages = 5,
  disabled = false,
}: Props) {
  const { t } = useTranslation();

  return (
    <View className="gap-3">
      <View className="flex-row flex-wrap gap-3">
        {images.map((image) => (
          <View
            key={image.uri}
            className="relative h-24 w-24 overflow-hidden rounded-xl border border-line bg-paper"
          >
            <Image
              source={{ uri: image.uri }}
              className="h-full w-full"
              resizeMode="cover"
            />

            {!disabled && (
              <Pressable
                onPress={() => onRemove(image.uri)}
                accessibilityRole="button"
                accessibilityLabel={t("Remove image")}
                className="absolute right-1 top-1 h-7 w-7 items-center justify-center rounded-full bg-black/70"
              >
                <X size={15} color="#ffffff" />
              </Pressable>
            )}
          </View>
        ))}

        {images.length < maxImages && (
          <Pressable
            onPress={onAdd}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={t("Add photos")}
            className="h-24 w-24 items-center justify-center rounded-xl border border-dashed border-leaf/50 bg-leaf-soft"
          >
            <ImagePlus size={23} color="#1f7a4d" />

            <Text className="mt-2 text-xs font-semibold text-leaf">
              {t("Add photos")}
            </Text>
          </Pressable>
        )}
      </View>

      <Text className="text-xs text-mute">
        {t("{{count}} of {{max}} photos selected", {
          count: images.length,
          max: maxImages,
        })}
      </Text>
    </View>
  );
}