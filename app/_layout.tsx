import { Stack } from "expo-router";
import { MockAuthProvider } from "@/components/MockAuth";
import "../global.css";

export default function RootLayout() {
  return (
    <MockAuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(root)" />
      </Stack>
    </MockAuthProvider>
  );
}
