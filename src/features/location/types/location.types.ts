
import type { MapCoordinate } from "@/components/map";

export type LocationSelection = MapCoordinate & {
  label?: string;
  locality?: string;
  landmark?: string;
};
