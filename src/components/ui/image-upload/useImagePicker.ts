// import { useState } from "react";
// import * as ImagePicker from "expo-image-picker";
// import type { ImagePickerAsset } from "expo-image-picker";
// import { Alert } from "react-native";

// type Options = {
//   maxImages?: number;
// };

// export function useImagePicker({ maxImages = 5 }: Options = {}) {
//   const [images, setImages] = useState<ImagePickerAsset[]>([]);
//   const [loading, setLoading] = useState(false);

//   const pickImages = async () => {
//     const remaining = maxImages - images.length;

//     if (remaining <= 0 || loading) return;

//     try {
//       setLoading(true);

//       const permission =
//         await ImagePicker.requestMediaLibraryPermissionsAsync();

//       if (!permission.granted) {
//         Alert.alert(
//           "Permission required",
//           "Please allow access to your photo library.",
//         );
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ["images"],
//         allowsMultipleSelection: true,
//         selectionLimit: remaining,
//         quality: 0.8,
//       });

//       if (result.canceled) return;

//       setImages((current) => {
//         const existing = new Set(current.map((item) => item.uri));

//         const additions = result.assets.filter(
//           (item) => !existing.has(item.uri),
//         );

//         return [...current, ...additions].slice(0, maxImages);
//       });
//     } catch {
//       Alert.alert("Error", "Unable to select images.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const removeImage = (uri: string) => {
//     setImages((current) => current.filter((item) => item.uri !== uri));
//   };

//   const clearImages = () => setImages([]);

//   return {
//     images,
//     setImages,
//     pickImages,
//     removeImage,
//     clearImages,
//     loading,
//     canAddMore: images.length < maxImages,
//     remaining: Math.max(0, maxImages - images.length),
//   };
// }

//  pick from gaallery and snaap 
 import { useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import type { ImagePickerAsset } from "expo-image-picker";

type Options = {
  maxImages?: number;
  quality?: number;
};

export function useImagePicker({
  maxImages = 5,
  quality = 0.8,
}: Options = {}) {
  const [images, setImages] = useState<ImagePickerAsset[]>([]);
  const [loading, setLoading] = useState(false);

  const remaining = Math.max(0, maxImages - images.length);
  const canAddMore = remaining > 0;

  const addImages = (newImages: ImagePickerAsset[]) => {
    setImages((current) => {
      const existingUris = new Set(
        current.map((image) => image.uri),
      );

      const uniqueImages = newImages.filter(
        (image) => !existingUris.has(image.uri),
      );

      return [...current, ...uniqueImages].slice(0, maxImages);
    });
  };

  // Select multiple images from the device gallery.
  const pickImages = async () => {
    if (!canAddMore || loading) return;

    try {
      setLoading(true);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow Ndensi to access your photos.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: remaining,
        quality,
      });

      if (!result.canceled && result.assets.length > 0) {
        addImages(result.assets);
      }
    } catch (error) {
      console.error("Gallery error:", error);

      Alert.alert(
        "Unable to select images",
        "Something went wrong while opening your gallery.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Take a new photo directly using the device camera.
  const takePhoto = async () => {
    if (!canAddMore || loading) return;

    try {
      setLoading(true);

      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow Ndensi to access your camera.",
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: false,
        quality,
      });

      if (!result.canceled && result.assets.length > 0) {
        addImages(result.assets);
      }
    } catch (error) {
      console.error("Camera error:", error);

      Alert.alert(
        "Camera error",
        "Unable to capture an image.",
      );
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (uri: string) => {
    setImages((current) =>
      current.filter((image) => image.uri !== uri),
    );
  };

  const clearImages = () => {
    setImages([]);
  };

  return {
    images,
    setImages,
    addImages,
    pickImages,
    takePhoto,
    removeImage,
    clearImages,
    loading,
    canAddMore,
    remaining,
  };
}