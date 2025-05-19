import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

const NotFoundScreen = () => {
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>404</Text>
            <Text style={styles.subtitle}>Page Not Found</Text>
            <TouchableOpacity
                style={[styles.button, countdown > 0 && { backgroundColor: "#ccc" }]}
                onPress={() => router.replace("/")}
                disabled={countdown > 0}
            >
                <Text style={styles.buttonText} onPress={() => router.replace("/(tabs)/home/home_screen")}>
                    {countdown > 0 ? `Please wait ${countdown}s` : "Back to Welcome"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 24,
    },
    title: {
        fontSize: 64,
        fontWeight: "bold",
        color: "#7C3AED",
    },
    subtitle: {
        fontSize: 20,
        color: "#6B7280",
        marginBottom: 32,
    },
    button: {
        backgroundColor: "#7C3AED",
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 24,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export default NotFoundScreen;