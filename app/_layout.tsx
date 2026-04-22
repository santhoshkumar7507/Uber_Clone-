import { Stack } from "expo-router";
import { MockAuthProvider } from "@/components/MockAuth";
import "../global.css";

if (typeof setImmediate === "undefined") {
  global.setImmediate = ((fn: () => void) => setTimeout(fn, 0)) as any;
}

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
