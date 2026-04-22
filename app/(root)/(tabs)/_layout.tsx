import { Tabs } from "expo-router";
import { View } from "react-native";
import { Home, List, MessageSquare, User } from "lucide-react-native";

const TabIcon = ({ Icon, focused }: { Icon: any; focused: boolean }) => (
  <View
    className={`flex flex-row justify-center items-center rounded-full ${
      focused ? "bg-secondary/20" : ""
    } p-2`}
  >
    <Icon size={24} color={focused ? "#2563eb" : "#858585"} />
  </View>
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#858585",
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#000000",
          borderTopColor: "#121212",
          height: 80,
          paddingBottom: 20,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={Home} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="rides"
        options={{
          title: "Rides",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={List} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={MessageSquare} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={User} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
