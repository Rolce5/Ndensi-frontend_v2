
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Marker as NativeMarker } from "react-native-maps";

import type {
  MapMarkerData,
} from "./map.types";

type MapMarkerProps = {
  marker: MapMarkerData;
  selected?: boolean;
  onPress?: (marker: MapMarkerData) => void;
};

const MARKER_COLORS: Record<string, string> = {
  water: "#01579B",
  customer: "#263238",
  provider: "#1B5E20",
  transporter: "#F9A825",
  waste: "#1B5E20",
  collection: "#2E7D32",
  destination: "#D97706",
  default: "#455A64",
};

const MARKER_LABELS: Record<string, string> = {
  water: "W",
  customer: "C",
  provider: "P",
  transporter: "T",
  waste: "W",
  collection: "R",
  destination: "D",
  default: "•",
};

export default function MapMarker({
  marker,
  selected = false,
  onPress,
}: MapMarkerProps) {
  const kind = marker.kind ?? "default";

  const color =
    marker.color ?? MARKER_COLORS[kind] ?? MARKER_COLORS.default;

  return (
    <NativeMarker
      coordinate={marker.coordinate}
      title={marker.title}
      description={marker.description}
      onPress={() => onPress?.(marker)}
      tracksViewChanges={false}
      zIndex={selected ? 10 : 1}
    >
      <View style={styles.container}>
        <View
          style={[
            styles.pin,
            {
              backgroundColor: color,
              width: selected ? 44 : 36,
              height: selected ? 44 : 36,
              borderRadius: selected ? 22 : 18,
            },
          ]}
        >
          <Text style={styles.label}>
            {MARKER_LABELS[kind] ?? MARKER_LABELS.default}
          </Text>
        </View>

        <View
          style={[
            styles.pointer,
            { borderTopColor: color },
          ]}
        />
      </View>
    </NativeMarker>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  pin: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  label: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  pointer: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 9,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    marginTop: -1,
  },
});
