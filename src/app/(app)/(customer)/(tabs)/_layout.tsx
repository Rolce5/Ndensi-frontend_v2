import { Bell, Home, ReceiptText, Recycle, Store, UserRound } from "lucide-react-native";

import { Tabs, useSegments } from "expo-router";


export default function TabsLayout() {
   const segments = useSegments();

  const hideTabBar = segments.some((segment) =>
    ["[id]", "transaction", "tracking", "confirmation", "rating", "create"].includes(
      segment
    )
  );
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: hideTabBar
           // tabBarActiveTintColor: colors.brand.water,

        // tabBarInactiveTintColor: colors.text.secondary,
          ? { display: "none" }
          : {
              backgroundColor: "#FFFFFF",
              borderTopColor: "#E2E8E3",
            },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",

          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="market"
        options={{
          title: "Market",

          tabBarIcon: ({ color, size }) => <Store color={color} size={size} />,
        }}
      />
      

      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",

          tabBarIcon: ({ color, size }) => <ReceiptText color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="waste"
        options={{
          title: "Waste",

          tabBarIcon: ({ color, size }) => <Recycle color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color, size }) => (
            <UserRound color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
