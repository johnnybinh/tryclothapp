import { Link, router } from 'expo-router';
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RegisterScreen = () => {

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButtonContainer}>
                <Ionicons name="arrow-back" size={24} color="black" />
                <Text style={styles.backButtonText}>Back to Login</Text>
            </TouchableOpacity>
            <Text style={styles.welcomeText}>
                Welcome <Text style={styles.wave}>👋</Text>
            </Text>
            <Text style={styles.subText}>Enter your Credentials below</Text>

            <TextInput style={styles.input} placeholder="Name" />
            <TextInput style={styles.input} placeholder="Email" />
            <TextInput style={styles.input} placeholder="Password" secureTextEntry />

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Sign up</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        padding: 16,
    },
    backButtonContainer: {
        position: 'absolute',
        top: 60,
        left: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    wave: {
        fontSize: 24,
    },
    subText: {
        fontSize: 16,
        color: '#4B5563',
        textAlign: 'center',
        marginBottom: 24,
    },
    input: {
        width: '100%',
        padding: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        marginBottom: 16,
    },
    button: {
        width: '100%',
        padding: 12,
        backgroundColor: '#8B5CF6',
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    backButtonText: {
        color: '#8B5CF6',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    footerText: {
        fontSize: 14,
        color: '#4B5563',
    },
    signInText: {
        color: '#000000',
        fontWeight: 'bold',
    },
});

export default RegisterScreen;