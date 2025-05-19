import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { checkout } from "@/hooks/useCheckout";

const Checkout = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchCartItems = async () => {
            try {
                const storedCart = await AsyncStorage.getItem("cartItems");
                const parsedCart = storedCart ? JSON.parse(storedCart) : [];
                const formattedItems = Array.isArray(parsedCart)
                    ? parsedCart.map((item: any) => {
                        return {
                            id: item.itemId,
                            name: item.itemName,
                            price: item.price,
                            quantity: item.quantity || 1,
                            selected: true,
                            imageUrl: item.tempUrl?.[0] || item.imageUrl,
                        };
                    })
                    : [];
                setItems(formattedItems);
            } catch (error) {
                console.error("Error loading cart items", error);
            }
        };

        fetchCartItems();
    }, []);

    const updateQuantity = (id, increment) => {
        setItems(
            items.map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: Math.max(1, item.quantity + increment),
                    };
                }
                return item;
            })
        );
    };

    const toggleSelection = (id) => {
        setItems(
            items.map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        selected: !item.selected,
                    };
                }
                return item;
            })
        );
    };

    // const backToHome = () => {
    //     router.back();
    // };

    const totalPrice = items
        .filter(item => item.selected)
        .reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.productList}>
                {items.map((item) => (
                    <View key={item.id}>
                        <View style={styles.productItem}>
                            <Image
                                source={{ uri: item.imageUrl }}
                                style={styles.productImage}
                            />

                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{item.name}</Text>
                                <Text style={styles.itemPrice}>
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                </Text>
                            </View>

                            <View style={styles.quantityControl}>
                                <TouchableOpacity
                                    style={[styles.quantityButton, styles.minusButton]}
                                    onPress={() => updateQuantity(item.id, -1)}
                                >
                                    <Text style={styles.quantityButtonText}>-</Text>
                                </TouchableOpacity>

                                <View style={styles.quantityValue}>
                                    <Text>{item.quantity}</Text>
                                </View>

                                <TouchableOpacity
                                    style={[styles.quantityButton, styles.plusButton]}
                                    onPress={() => updateQuantity(item.id, 1)}
                                >
                                    <Text style={styles.quantityButtonText}>+</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.checkButton}
                                onPress={() => toggleSelection(item.id)}
                            >
                                <View style={[styles.checkmark, item.selected && styles.checkmarkSelected]}>
                                    {item.selected && <Text style={styles.checkmarkText}>✓</Text>}
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.divider} />
                    </View>
                ))}
            </ScrollView>

            <Text style={styles.totalPriceText}>
                Total: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}
            </Text>

            {/* Checkout Button */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.checkoutButton} onPress={checkout}>
                    <Text style={styles.checkoutButtonText}>
                        Checkout
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    placeholder: {
        width: 24,
    },
    productList: {
        flex: 1,
    },
    productItem: {
        flexDirection: 'row',
        padding: 16,
        alignItems: 'center',
        position: 'relative',
    },
    productImage: {
        width: 80,
        height: 80,
        borderRadius: 4,
        backgroundColor: '#f5f5f5',
    },
    productInfo: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'space-between',
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    productSize: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    quantityControl: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#7c4dff',
    },
    plusButton: {
        backgroundColor: '#7c4dff',
    },
    minusButton: {
        backgroundColor: '#7c4dff',
    },
    quantityButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    quantityValue: {
        width: 36,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 8,
    },
    checkButton: {
        padding: 16,
        marginBottom: 24,
        marginRight: 16,
    },
    checkmark: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
    },
    checkmarkSelected: {
        backgroundColor: '#000',
    },
    checkmarkText: {
        color: 'white',
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    checkoutButton: {
        backgroundColor: '#7c4dff',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
    },
    checkoutButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemPrice: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
        marginTop: 8,
    },
    totalPriceText: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'right',
        margin: 16,
    },
});

export default Checkout;