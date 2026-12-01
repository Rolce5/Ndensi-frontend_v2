
import type { LocationSelection } from "../types/location.types";

type LocationPickerCallback = (location: LocationSelection) => void;

let onLocationSelected: LocationPickerCallback | null = null;
let initialLocation: LocationSelection | null = null;

export function openLocationPicker(
  initial: LocationSelection | null,
  callback: LocationPickerCallback
) {
  initialLocation = initial;
  onLocationSelected = callback;
}

export function getInitialLocation() {
  return initialLocation;
}

export function completeLocationPicker(location: LocationSelection) {
  onLocationSelected?.(location);

  onLocationSelected = null;
  initialLocation = null;
}

export function cancelLocationPicker() {
  onLocationSelected = null;
  initialLocation = null;
}
