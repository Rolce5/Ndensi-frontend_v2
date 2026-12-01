
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type MapControlsProps = {
  onLocate?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
};

export default function MapControls({
  onLocate,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Zoom in"
        onPress={onZoomIn}
        style={styles.button}
      >
        <Text style={styles.icon}>+</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Zoom out"
        onPress={onZoomOut}
        style={styles.button}
      >
        <Text style={styles.icon}>−</Text>
      </Pressable>

      <View style={styles.divider} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Find my location"
        onPress={onLocate}
        style={styles.button}
      >
        <Text style={styles.locationIcon}>◎</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 14,
    top: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 4,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },
  button: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: "#263238",
    fontSize: 26,
    fontWeight: "500",
  },
  locationIcon: {
    color: "#01579B",
    fontSize: 25,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 5,
  },
});
