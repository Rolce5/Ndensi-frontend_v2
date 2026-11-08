
// import { Stack, Redirect, useSegments } from 'expo-router';
// import { View, ActivityIndicator } from 'react-native';

// import { useAuth } from '@/providers/AuthProvider';
// import { useActiveContext } from '@/features/workspace/hooks/useActiveContext';
// import { FlowLoader } from '@/components/ui/FlowLoader';

// export default function AppLayout() {
//   const { isAuthenticated, status } = useAuth();
//   const { activeContext, isLoading: contextLoading } =
//     useActiveContext();

//   const segments = useSegments();

//   if (status === "loading" || (isAuthenticated && contextLoading)) {
//     return (
//       <View className="flex-1 items-center justify-center bg-paper">
//         <FlowLoader />
//       </View>
//     );
//   }

//   if (!isAuthenticated) {
//     return <Redirect href="/(auth)/login" />;
//   }

//   const isContextSelector = segments.includes('context-select');

//   if (!activeContext && !isContextSelector) {
//     return <Redirect href="/(app)/context-select" />;
//   }

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="context-selector" />

//       <Stack.Screen name="(customer)" />
//       <Stack.Screen name="(water-provider)" />
//       <Stack.Screen name="(waste-producer)" />
//       <Stack.Screen name="(recycler)" />
//       <Stack.Screen name="(processor)" />
//       <Stack.Screen name="(transporter)" />
//       <Stack.Screen name="(organization)" />
//     </Stack>
//   );
// }


import { Stack, Redirect, useSegments } from 'expo-router';
import { View } from 'react-native';


import { useAuth } from '@/providers/AuthProvider';
import { FlowLoader } from '@/components/ui/FlowLoader';
import { useActiveContext } from '@/features/workspace/context/ActiveContextProvider';

export default function AppLayout() {
  const { isAuthenticated, status } = useAuth();

  const {
    activeContext,
    isReady,
  } = useActiveContext();

  const segments = useSegments();

  // Wait for authentication initialization.
  if (status === 'loading') {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  // Only authenticated users can access this route group.
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Wait until the saved context has been restored.
  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  const isContextSelector =
    segments.includes('context-selector');

  // No selected context? Require the user to select one.
  if (!activeContext && !isContextSelector) {
    return <Redirect href="/(app)/context-selector" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="context-selector" />

      <Stack.Screen name="(customer)" />
      <Stack.Screen name="(water-provider)" />
      <Stack.Screen name="(waste-producer)" />
      <Stack.Screen name="(recycler)" />
      <Stack.Screen name="(processor)" />
      <Stack.Screen name="(transporter)" />
      <Stack.Screen name="(organization)" />
    </Stack>
  );
}
