import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import {router} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const DetailsScreen = () => {
    const handleTryNow = async () => {
        const imageUrl = 'https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg';
        try {
            await AsyncStorage.setItem('selectedCloth', imageUrl);
            router.push('/(tabs)/home/camera');
        } catch (error) {
            console.error('Error saving image:', error);
        }
    };
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <FontAwesome name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Details</Text>
                <View style={{ width: 24 }} />
            </View>

            <Image
                source={{ uri: 'https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg' }}
                style={styles.image}
            />

            <View style={styles.iconRow}>
                <View style={styles.iconContainer}>
                    <FontAwesome name="heart" size={24} color="red" />
                    <Text style={styles.iconText}>1234</Text>
                </View>
                <View style={styles.iconContainer}>
                    <FontAwesome name="comment" size={24} color="gray" />
                    <Text style={styles.iconText}>1234</Text>
                </View>
            </View>

            <View style={styles.descriptionContainer}>
                <Text style={styles.title}>White And Black Shirt</Text>
                <Text style={styles.description}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                </Text>
            </View>

            {/* Button */}
            <TouchableOpacity style={styles.button} onPress={handleTryNow}>
                <Text style={styles.buttonText}>Try Now</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingTop: 60,
        paddingHorizontal: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
        backgroundColor: '#ffffff',
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333333',
    },
    image: {
        width: '100%',
        height: 400,
        resizeMode: 'contain',
    },
    iconRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconText: {
        marginLeft: 8,
        fontSize: 16,
    },
    descriptionContainer: {
        padding: 16,
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 16,
        color: '#6b7280',
        textAlign: 'center',
        marginTop: 8,
    },
    button: {
        backgroundColor: '#6b21a8',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 8,
        marginTop: 16,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default DetailsScreen;