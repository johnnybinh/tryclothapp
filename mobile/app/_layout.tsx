import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
      <>
        <Stack
            screenOptions={{
              headerStyle: {
                backgroundColor: "#6200ee",
              },
              headerTintColor: "#fff",
              headerTitleStyle: {
                fontWeight: "bold",
              },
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
      </>
  );
}