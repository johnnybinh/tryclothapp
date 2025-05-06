import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { setToken } from "@/service/localStorageService";
import { router } from "expo-router";
import Toast from "react-native-toast-message";
import {FontAwesome, Ionicons} from "@expo/vector-icons";
import { Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");



const RegisterScreen = () => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [errorMessages, setErrorMessages] = useState({
        username:"",
        password: "",
        email: "",
    });


    const validatePassword = (password: string): string[] => {
        const errors: string[] = [];

        if (!/(?=.*[a-z])/.test(password)) {
            errors.push("Password must include at least one lowercase letter.");
        }
        if (!/(?=.*[A-Z])/.test(password)) {
            errors.push("Password must include at least one uppercase letter.");
        }
        if (!/(?=.*\d)/.test(password)) {
            errors.push("Password must include at least one digit.");
        }
        if (password.length < 8) {
            errors.push("Password must be at least 8 characters long.");
        }

        return errors;
    };
    const handleSubmit = async () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const errors = { username: "", password: "", email: "" };

        if (!emailRegex.test(email)) {
            errors.email = "Invalid email format";
        }

        if (username.length < 3) {
            errors.username = "Username must be at least 3 characters";
        }

        const passwordErrors = validatePassword(password);
        if (passwordErrors.length > 0) {
            errors.password = passwordErrors.join("\n");
        }

        setErrorMessages(errors);

        if (errors.username || errors.password || errors.email) {
            return;
        }

        try {
            const response = await fetch("http://localhost:8888/api/v1/tryclothapp/accounts/registration", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                }),
            });

            const data = await response.json();

            if (data.code !== 1000) {
                Toast.show({
                    type: "error",
                    text1: "Register Failed",
                    text2: "Please try again",
                });
            }

            Toast.show({
                type: "success",
                text1: "Register Successful",
                text2: "Welcome to TryCloth!",
            });

            router.back();
        } catch (error) {
            setErrorMessages((prev) => ({
                ...prev,
                username: (error as Error).message,
            }));
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity
                onPress={() => router.back()}
                style={styles.backButtonContainer}
            >
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <View style={styles.formContainer}>
                <Text style={styles.title}>Welcome <Text style={styles.wave}>👋</Text></Text>
                <Text style={styles.subtitle}>Enter your Credentials below</Text>

                <View style={styles.row}>
                    <TextInput
                        style={[styles.input, styles.halfInput]}
                        placeholder="First Name"
                        keyboardType="default"
                        value={firstName}
                        onChangeText={setFirstName}
                    />
                    <TextInput
                        style={[styles.input, styles.halfInput]}
                        placeholder="Last Name"
                        keyboardType="default"
                        value={lastName}
                        onChangeText={setLastName}
                    />
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    keyboardType="default"
                    value={username}
                    onChangeText={setUsername}
                />
                {errorMessages.username ? <Text style={styles.errorText}>{errorMessages.username}</Text> : null}

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        secureTextEntry={!isPasswordVisible}
                        value={password}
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
                {errorMessages.password ? (
                    <View>
                        {errorMessages.password.split("\n").map((error, index) => (
                            <Text key={index} style={styles.errorText}>
                                • {error}
                            </Text>
                        ))}
                    </View>
                ) : (
                    <View style={styles.hintContainer}>
                        <Text style={styles.hintText}>• At least 8 characters long</Text>
                        <Text style={styles.hintText}>• At least one uppercase letter</Text>
                        <Text style={styles.hintText}>• At least one digit</Text></View>
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
                {errorMessages.email ? <Text style={styles.errorText}>{errorMessages.email}</Text> : null}

                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Sign Up</Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    Already have an account? <Text style={styles.signInText} onPress={() => router.back()}>Sign In</Text>
                </Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f3f4f6',
    },
    formContainer: {
        width: '90%',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    wave: {
        fontSize: 24,
    },
    subtitle: {
        fontSize: 14,
        color: '#4b5563',
        textAlign: 'center',
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfInput: {
        flex: 1,
        marginRight: 5,
    },
    button: {
        backgroundColor: '#8b5cf6',
        paddingVertical: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    footerText: {
        textAlign: 'center',
        color: '#4b5563',
        marginTop: 20,
    },
    signInText: {
        fontWeight: 'bold',
        color: 'black',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
    },
    hintContainer: {
        marginBottom: 10,
    },
    hintText: {
        color: '#6b7280',
        fontSize: 12,
        marginBottom: 5,
    },
    inputContainer: {
        position: "relative",
        width: "100%",
        marginBottom: 16,
    },
    input: {
        height: 40,
        borderColor: "#e5e7eb",
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingRight: 40,
        backgroundColor: "#f9fafb",
        marginBottom: 16,
    },
    eyeIcon: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: [{ translateY: -12 }],
        height: 24,
        width: 24,
        justifyContent: "center",
        alignItems: "center",
    },
    backButtonContainer: {
        position: "absolute",
        top: 60,
        left: 16,
        flexDirection: "row",
        alignItems: "center",
    },
});

export default RegisterScreen;