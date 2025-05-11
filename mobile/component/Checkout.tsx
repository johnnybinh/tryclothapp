import React, {useEffect, useState} from 'react';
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
import {router} from "expo-router";
import {Ionicons} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Checkout= () => {
    const [items, setItems] = useState([
        { id: 1, name: 'White And Black Shirt', size: 'XXL', quantity: 1, price: 200000, selected: true },
        { id: 2, name: 'White And Black Shirt', size: 'XXL', quantity: 1, price: 250000, selected: true },
    ]);
    const [data, setData] = useState(null);

    useEffect(() => {

        const itemId = AsyncStorage.getItem('selectedClothIdCart')
        let intervalId: NodeJS.Timeout;

        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:8082/item/${itemId}');
                if (!response.ok) {
                    throw new Error(`Failed to fetch data: ${response.statusText}`);
                }
                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        intervalId = setInterval(fetchData, 5000);

        return () => clearInterval(intervalId);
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

    const backToHome = () => {
        router.back();
    }

    const totalPrice = items
        .filter(item => item.selected)
        .reduce((sum, item) => sum + item.price * item.quantity, 0);


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={backToHome}>
                    <Ionicons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={styles.placeholder} />
            </View>

            {/* Product List */}
            <ScrollView style={styles.productList}>
                {items.map((item) => (
                    <View key={item.id}>
                        <View style={styles.productItem}>
                            <Image
                                source={{ uri: 'https://via.placeholder.com/80x80' }}
                                style={styles.productImage}
                            />

                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{item.name}</Text>
                                <Text style={styles.productSize}>Size: {item.size}</Text>

                                <View style={styles.quantityControl}>
                                    <TouchableOpacity
                                        style={[styles.quantityButton, styles.plusButton]}
                                        onPress={() => updateQuantity(item.id, 1)}
                                    >
                                        <Text style={styles.quantityButtonText}>+</Text>
                                    </TouchableOpacity>

                                    <View style={styles.quantityValue}>
                                        <Text>{item.quantity}</Text>
                                    </View>

                                    <TouchableOpacity
                                        style={[styles.quantityButton, styles.minusButton]}
                                        onPress={() => updateQuantity(item.id, -1)}
                                    >
                                        <Text style={styles.quantityButtonText}>-</Text>
                                    </TouchableOpacity>
                                </View>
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
                <TouchableOpacity style={styles.checkoutButton}>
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
    backButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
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
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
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
    },
    checkButton: {
        padding: 8,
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
    },
    checkoutButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    totalPriceContainer: {
        padding: 16,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#f0f0f0',
        backgroundColor: '#fff',
    },
    totalPriceText: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'right',
    },
});

export default Checkout;