import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";
import Toast from 'react-native-toast-message';

const LoginScreen = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async () => {
        try {
            const response = await fetch("http://localhost:8080/tryclothapp/auth/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                }),
            });

            const data = await response.json();

            if (data.code !== 1000) {
                Toast.show({
                    type: 'error',
                    text1: 'Login Failed',
                    text2: 'Invalid username or password',
                });
                return;
            }

            Toast.show({
                type: 'success',
                text1: 'Login Successful',
                text2: 'Welcome back!',
            });

            setTimeout(() => {
                router.push("/(tabs)/home/home_screen");
            }, 1000);
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'An error occurred. Please try again.',
            });
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButtonContainer}>
                <Ionicons name="arrow-back" size={24} color="black" />
                <Text style={styles.backButtonText}>Back to Welcome</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Welcome back <Text style={styles.wave}>👋</Text></Text>
            <Text style={styles.subtitle}>Enter your Credentials below</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                keyboardType="default"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Text style={styles.forgotPassword}>Forgot password?</Text>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>
            <Text style={styles.footerText}>
                Don't have an account?
                <Link href={"/(tabs)/home/register"}>
                    <Text style={styles.signUp}>Sign Up</Text>
                </Link>
            </Text>
            <Toast />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 20,
    },
    backButtonContainer: {
        position: 'absolute',
        top: 60,
        left: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    wave: {
        fontSize: 24,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginVertical: 10,
    },
    input: {
        width: '100%',
        padding: 10,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        marginVertical: 10,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        color: '#6B7280',
        marginBottom: 20,
    },
    button: {
        width: '100%',
        padding: 15,
        backgroundColor: '#6B21A8',
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    backButtonText: {
        color: '#8B5CF6',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    footerText: {
        color: '#6B7280',
    },
    signUp: {
        fontWeight: 'bold',
        color: '#000',
    },
});

export default LoginScreen;