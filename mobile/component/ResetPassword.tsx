import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";
import {FontAwesome} from "@expo/vector-icons";

const ResetPassword = () => {
    const [newPassword, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);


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

    const handleSubmit = async () => {
        const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
        try {
            const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
            const payload = { email, newPassword };

            const response = await fetch(
                `http://${url}:8888/api/v1/tryclothapp/accounts/reset-password`,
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
                    text2: "Invalid password reset request",
                });
                return;
            }

            Toast.show({
                type: "success",
                text1: "Password Reset",
                text2: "You can now log in!",
            });
            setTimeout(() => {
                router.replace("/(tabs)/auth/login");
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
            <Text style={styles.title}>Reset Your Password</Text>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="New Password"
                    secureTextEntry={!isPasswordVisible}
                    value={newPassword}
                    onChangeText={setPassword}
                />
                <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                >
                    <FontAwesome
                        name={isPasswordVisible ? "eye" : "eye-slash"}
                        size={20}
                        color="#6b7280"
                    />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Reset Password</Text>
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
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    inputContainer: {
        position: "relative",
        marginBottom: 10,
        width: "100%",
    },

    input: {
        width: "100%",
        padding: 10,
        paddingRight: 40,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
    },

    eyeIcon: {
        position: "absolute",
        right: 10,
        top: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
    },

    button: {
        width: "100%",
        padding: 15,
        backgroundColor: "#6B21A8",
        borderRadius: 8,
        marginTop: 20,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },

});

export default ResetPassword;