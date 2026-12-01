
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import NativeMapView, {
  type Region,
} from "react-native-maps";
import * as Location from "expo-location";

import MapMarker from "./MapMarker";
import MapControls from "./MapControls";
import MapRoute from "./MapRoute";
import MapCoverage from "./MapCoverage";

import type {
  MapCoordinate,
  MapCoverageArea,
  MapMarkerData,
  MapRegion,
  MapType,
} from "./map.types";

type MapViewProps = {
  height?: number;
  markers?: MapMarkerData[];
  selected?: string;
  onSelect?: (marker: MapMarkerData) => void;

  route?: MapCoordinate[];
  routeColor?: string;

  coverage?: MapCoverageArea[];

  initialRegion?: MapRegion;
  mapType?: MapType;

  showControls?: boolean;
  showUserLocation?: boolean;

  onMapPress?: (coordinate: MapCoordinate) => void;
  onLocate?: (coordinate: MapCoordinate) => void;

  containerStyle?: StyleProp<ViewStyle>;
};

const DEFAULT_REGION: MapRegion = {
  latitude: 0,
  longitude: 0,
  latitudeDelta: 80,
  longitudeDelta: 80,
};

function getInitialRegion(
  initialRegion?: MapRegion,
  markers: MapMarkerData[] = [],
): MapRegion {
  if (initialRegion) {
    return initialRegion;
  }

  if (markers.length > 0) {
    return {
      ...markers[0].coordinate,
      latitudeDelta: 0.08,
      longitudeDelta: 0.08,
    };
  }

  return DEFAULT_REGION;
}

export default function MapView({
  height = 300,
  markers = [],
  selected,
  onSelect,
  route = [],
  routeColor = "#01579B",
  coverage = [],
  initialRegion,
  mapType = "standard",
  showControls = true,
  showUserLocation = false,
  onMapPress,
  onLocate,
  containerStyle,
}: MapViewProps) {
  const mapRef = useRef<NativeMapView | null>(null);

  const [currentRegion, setCurrentRegion] =
    useState<Region>(() =>
      getInitialRegion(initialRegion, markers),
    );

  const [locationEnabled, setLocationEnabled] =
    useState(false);

  const handleZoom = (factor: number) => {
    const nextRegion = {
      ...currentRegion,
      latitudeDelta: Math.max(
        0.002,
        Math.min(100, currentRegion.latitudeDelta * factor),
      ),
      longitudeDelta: Math.max(
        0.002,
        Math.min(100, currentRegion.longitudeDelta * factor),
      ),
    };

    mapRef.current?.animateToRegion(nextRegion, 250);
  };

  const handleLocate = async () => {
    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        return;
      }

      setLocationEnabled(true);

      const position =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      const coordinate: MapCoordinate = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      const nextRegion: Region = {
        ...coordinate,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      };

      mapRef.current?.animateToRegion(nextRegion, 700);
      onLocate?.(coordinate);
    } catch (error) {
      console.warn("Unable to get current location:", error);
    }
  };

  const handleMapPress = (event: {
    nativeEvent: {
      coordinate: MapCoordinate;
    };
  }) => {
    onMapPress?.(event.nativeEvent.coordinate);
  };

  return (
    <View
      style={[
        styles.container,
        { height },
        containerStyle,
      ]}
    >
      <NativeMapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={getInitialRegion(
          initialRegion,
          markers,
        )}
        mapType={mapType}
        showsCompass
        showsScale
        showsMyLocationButton={false}
        showsUserLocation={
          showUserLocation || locationEnabled
        }
        toolbarEnabled={false}
        moveOnMarkerPress={false}
        onRegionChangeComplete={setCurrentRegion}
        onPress={handleMapPress}
      >
        {coverage.length > 0 && (
          <MapCoverage areas={coverage} />
        )}

        {route.length >= 2 && (
          <MapRoute
            coordinates={route}
            color={routeColor}
          />
        )}

        {markers.map((marker) => (
          <MapMarker
            key={marker.id}
            marker={marker}
            selected={selected === marker.id}
            onPress={onSelect}
          />
        ))}
      </NativeMapView>

      {showControls && (
        <MapControls
          onLocate={handleLocate}
          onZoomIn={() => handleZoom(0.5)}
          onZoomOut={() => handleZoom(2)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
    borderRadius: 16,
    backgroundColor: "#E8F0F3",
  },
});
