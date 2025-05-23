import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";

const Otp = () => {
    const [otp, setOtp] = useState("");
    const [email, setEmail] = useState("");
    const [countdown, setCountdown] = useState(60);

    useEffect(() => {
        const fetchEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem("email");
                if (storedEmail) {
                    setEmail(storedEmail);
                }
            } catch (error) {
                console.error("Failed to fetch email from AsyncStorage:", error);
            }
        };

        fetchEmail();
    }, []);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [countdown]);

    const handleSubmit = async () => {
        const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
        try {
            const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
            const payload = { email, otp };

            const response = await fetch(
                `http://${url}:8888/api/v1/notification/email/verify`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const data = await response.json();
            if (data.code !== 1000) {
                Toast.show({
                    type: "error",
                    text1: "Failed",
                    text2: "Invalid OTP or request failed",
                });
                return;
            }

            Toast.show({
                type: "success",
                text1: "OTP Verified",
                text2: "You can now proceed!",
            });
            setTimeout(() => {
                router.replace("/(tabs)/auth/reset_password");
            }, 1000);
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "An error occurred. Please try again.",
            });
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => router.back()}
                style={styles.backButtonContainer}
            >
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>
                Welcome back <Text style={styles.wave}>👋</Text>
            </Text>
            <Text style={styles.subtitle}>Enter your OTP below</Text>
            <TextInput
                style={styles.input}
                placeholder="OTP Code"
                keyboardType="default"
                value={otp}
                onChangeText={setOtp}
            />
            <Text style={styles.subtitle}>
                If you don't receive OTP:{" "}
                {countdown > 0 ? (
                    <Text style={styles.countdownText}>{countdown}s</Text>
                ) : (
                    <Text style={styles.signUp} onPress={handleSubmit}>
                        Resend OTP
                    </Text>
                )}
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Confirm</Text>
            </TouchableOpacity>
            <Toast />
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        paddingHorizontal: 20,
    },
    backButtonContainer: {
        position: "absolute",
        top: 60,
        left: 16,
        flexDirection: "row",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
    },
    wave: {
        fontSize: 24,
    },
    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
        marginVertical: 10,
    },
    input: {
        width: "100%",
        padding: 10,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        marginVertical: 10,
    },
    forgotPassword: {
        alignSelf: "flex-end",
        color: "#6B7280",
        marginBottom: 20,
    },
    button: {
        width: "100%",
        padding: 15,
        backgroundColor: "#6B21A8",
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 20,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    backButtonText: {
        color: "#8B5CF6",
        fontWeight: "bold",
        marginLeft: 8,
    },
    footerText: {
        color: "#6B7280",
    },
    signUp: {
        fontWeight: "bold",
        color: "#000",
    },
    inputContainer: {
        position: "relative",
        marginBottom: 10,
    },
    eyeIcon: {
        position: "absolute",
        right: 30,
        top: 3,
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
    },
    countdownText: {
        fontWeight: "bold",
        color: "#6B7280",
    },
});

export default Otp;
