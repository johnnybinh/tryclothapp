import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");

const ProductCard = ({ item, onPress }) => {
    return (
        <View style={styles.card}>
            <TouchableOpacity onPress={onPress}>
                <Image source={item.tempUrl} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.info}>
                <Text style={styles.title}>{item.itemName}</Text>
                <Text style={styles.subtitle}>
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                </Text>
                <TouchableOpacity style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>Details</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: screenWidth * 0.8,
        backgroundColor: "white",
        borderRadius: 10,
        marginRight: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: "100%",
        aspectRatio: 1,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        resizeMode: "contain",
    },
    info: {
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#7C3AED",
        textAlign: "center",
    },
    subtitle: {
        fontSize: 18, // Match the font size of the title
        fontWeight: "bold", // Match the font weight of the title
        color: "#6B7280",
        textAlign: "center", // Center the text
        marginTop: 8, // Add spacing between the title and price
    },
    button: {
        marginTop: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: "#7C3AED",
        borderRadius: 20,
    },
    buttonText: {
        color: "white",
        textAlign: "center",
    },
});

export default ProductCard;
