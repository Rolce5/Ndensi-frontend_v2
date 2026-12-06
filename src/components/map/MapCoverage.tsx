
    import React from "react";
    import { Circle } from "react-native-maps";

    import type { MapCoverageArea } from "./map.types";

    type MapCoverageProps = {
      areas: MapCoverageArea[];
    };

    export default function MapCoverage({
      areas,
    }: MapCoverageProps) {
      return (
        <>
          {areas.map((area) => (
            <Circle
              key={area.id}
              center={area.center}
              radius={area.radiusMeters}
              fillColor={
                area.fillColor ?? "rgba(27, 94, 32, 0.12)"
              }
              strokeColor={
                area.strokeColor ?? "#1B5E20"
              }
              strokeWidth={area.strokeWidth ?? 2}
            />
          ))}
        </>
      );
    }
