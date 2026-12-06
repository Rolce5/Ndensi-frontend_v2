import React, { PropsWithChildren } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { onlineManager, QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/libs/query-client';

onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => {
    // Let requests proceed while reachability is being determined, but pause
    // them as soon as the device or its internet connection is known offline.
    setOnline(
      state.isConnected !== false && state.isInternetReachable !== false,
    );
  }),
);

export function QueryProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}