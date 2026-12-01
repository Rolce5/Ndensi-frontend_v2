import { Pressable, Text, View } from "react-native";
import { ImagePlus } from "lucide-react-native";
import type { ImagePickerAsset } from "expo-image-picker";

type Props = {
  images: ImagePickerAsset[];
  onAdd: () => void;
  disabled?: boolean;
};

export function ImageUploadDropzone({
  images,
  onAdd,
  disabled,
}: Props) {
  return (
    <Pressable
      onPress={onAdd}
      disabled={disabled}
      className="items-center justify-center rounded-2xl border-2 border-dashed border-leaf/40 bg-leaf-soft px-5 py-8"
    >
      <View className="mb-3 h-14 w-14 items-center justify-center rounded-2xl bg-white">
        <ImagePlus size={26} color="#1f7a4d" />
      </View>

      <Text className="font-semibold text-ink">
        Upload images
      </Text>

      <Text className="mt-1 text-center text-xs text-mute">
        Select images from your device
      </Text>

      {images.length > 0 && (
        <Text className="mt-3 text-xs font-medium text-leaf">
          {images.length} image(s) selected
        </Text>
      )}
    </Pressable>
  );
}