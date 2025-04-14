import { Stack } from "expo-router";
import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import React from "react";

export default function RootLayout() {
  return (
    <GluestackUIProvider mode="light">
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#6200ee",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          headerShown: false,
          gestureEnabled: false,
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            title: "Mood Tracker",
            headerShown: false,
          }}
        />
      </Stack>
    </GluestackUIProvider>
  );
}
