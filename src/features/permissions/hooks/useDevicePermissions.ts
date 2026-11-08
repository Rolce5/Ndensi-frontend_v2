import { useState } from 'react';

import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

type PermissionState =
  | 'unknown'
  | 'granted'
  | 'denied';

export function useDevicePermissions() {
  const [location, setLocation] =
    useState<PermissionState>('unknown');

  const [notifications, setNotifications] =
    useState<PermissionState>('unknown');

  const requestLocation = async () => {
    const result =
      await Location.requestForegroundPermissionsAsync();

    const status = result.granted ? 'granted' : 'denied';

    setLocation(status);

    return status;
  };

  const requestNotifications = async () => {
    const current =
      await Notifications.getPermissionsAsync();

    const result = current.granted
      ? current
      : await Notifications.requestPermissionsAsync();

    const status = result.granted ? 'granted' : 'denied';

    setNotifications(status);

    return status;
  };

  return {
    location,
    notifications,
    requestLocation,
    requestNotifications,
  };
}