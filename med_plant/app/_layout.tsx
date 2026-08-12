
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="splash" />
      <Stack.Screen name="onboarding" />

      <Stack.Screen
        name="(auth)"
        options={{
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="(tabs)"
        options={{
          animation: "fade",
        }}
      />

      <Stack.Screen
        name="modal"
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
    </Stack>
  );
}

