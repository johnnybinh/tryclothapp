import React from "react";
import { ScrollView, Text, StyleSheet } from "react-native";
import ProductCard from "./ProductCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";

const ProductSection = ({ title, items}) => {
    const handleDetailsButton = async (itemId, quantity) => {
        try {
            await AsyncStorage.setItem('selectedItemId', JSON.stringify(itemId));
            await AsyncStorage.setItem('selectedItemqQuantity', JSON.stringify(quantity));
            router.push(`/details?itemId=${itemId}`);
        } catch (error) {
            console.error('Error saving itemId to AsyncStorage:', error);
        }
    };
    return (
        <>
            <Text style={styles.title}>{title}</Text>
            <ScrollView horizontal style={styles.scroll}>
                {items?.map((item) => (
                    <ProductCard
                        key={item.itemId}
                        item={item}
                        onPress={() => handleDetailsButton(item.itemId, item.quantity)}
                    />
                ))}
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
    },
    scroll: {
        marginBottom: 24,
    },
});

export default ProductSection;
