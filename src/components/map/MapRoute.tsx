
import React from "react";
import { Polyline } from "react-native-maps";

import type { MapCoordinate } from "./map.types";

type MapRouteProps = {
  coordinates: MapCoordinate[];
  color?: string;
  width?: number;
};

export default function MapRoute({
  coordinates,
  color = "#01579B",
  width = 5,
}: MapRouteProps) {
  if (coordinates.length < 2) {
    return null;
  }

  return (
    <Polyline
      coordinates={coordinates}
      strokeColor={color}
      strokeWidth={width}
      lineCap="round"
      lineJoin="round"
    />
  );
}
