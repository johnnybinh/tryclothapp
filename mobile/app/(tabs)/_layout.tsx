import { Stack } from "expo-router";

export default function Layout() {
    return (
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
            }}
        >
            <Stack.Screen name="home" />
            <Stack.Screen name="Welcome" options={{ title: "Welcome" }} />
        </Stack>
    );
}