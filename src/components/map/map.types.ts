
export type MapCoordinate = {
  latitude: number;
  longitude: number;
};

export type MapRegion = MapCoordinate & {
  latitudeDelta: number;
  longitudeDelta: number;
};

export type MapMarkerKind =
  | "water"
  | "customer"
  | "provider"
  | "transporter"
  | "waste"
  | "collection"
  | "destination"
  | "default";

export type MapMarkerData = {
  id: string;
  coordinate: MapCoordinate;
  title?: string;
  description?: string;
  kind?: MapMarkerKind;
  color?: string;
};

export type MapCoverageArea = {
  id: string;
  center: MapCoordinate;
  radiusMeters: number;
  fillColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
};

export type MapType =
  | "standard"
  | "satellite"
  | "hybrid"
  | "terrain";
