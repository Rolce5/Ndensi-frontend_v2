
import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import MapView from "./MapView";

import type {
  MapCoordinate,
  MapRegion,
} from "./map.types";

type MapLocationPickerProps = {
  value?: MapCoordinate | null;
  onChange: (coordinate: MapCoordinate) => void;
  initialRegion?: MapRegion;
  height?: number;
  title?: string;
  description?: string;
};

export default function MapLocationPicker({
  value,
  onChange,
  initialRegion,
  height = 380,
  title = "Select delivery location",
  description = "Tap anywhere on the map to select a location.",
}: MapLocationPickerProps) {
  const markers = value
    ? [
        {
          id: "selected-location",
          coordinate: value,
          title: "Selected location",
          description: "Your selected location",
          kind: "destination" as const,
        },
      ]
    : [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>
          {description}
        </Text>
      </View>

      <MapView
        height={height}
        markers={markers}
        initialRegion={initialRegion}
        onMapPress={onChange}
        onLocate={onChange}
      />

      {value && (
        <View style={styles.coordinates}>
          <Text style={styles.coordinateLabel}>
            Selected coordinates
          </Text>

          <Text style={styles.coordinateValue}>
            {value.latitude.toFixed(6)},{" "}
            {value.longitude.toFixed(6)}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#263238",
  },
  description: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 19,
  },
  coordinates: {
    padding: 12,
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    gap: 4,
  },
  coordinateLabel: {
    fontSize: 12,
    color: "#1B5E20",
    fontWeight: "600",
  },
  coordinateValue: {
    fontSize: 13,
    color: "#263238",
    fontWeight: "600",
  },
});
