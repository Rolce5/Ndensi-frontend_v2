import { Inbox, LayoutGrid,  ReceiptText,  Search,  UserRound } from "lucide-react-native";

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

          tabBarIcon: ({ color, size }) => <LayoutGrid color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="browse"
        options={{
          title: "Browse",

          tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="requests"
        options={{
          title: "Request",

          tabBarIcon: ({ color, size }) => <Inbox color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          title: "History",

          tabBarIcon: ({ color, size }) => <ReceiptText color={color} size={size} />,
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
