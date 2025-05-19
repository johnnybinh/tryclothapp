import AsyncStorage from "@react-native-async-storage/async-storage";
import { Linking } from "react-native";
import { router } from 'expo-router';

export const checkout = async () => {
    try {
        const storedCart = await AsyncStorage.getItem("cartItems");
        const cartItems = storedCart ? JSON.parse(storedCart) : [];

        if (cartItems.length === 0) {
            console.warn("Cart is empty. Cannot proceed with checkout.");
            return;
        }

        const response = await fetch(`http://localhost:8888/api/v1/payment/checkout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                cartItems.map((item: any) => ({
                    name: item.itemName,
                    price: item.price,
                    quantity: item.quantity,
                    currency: "VND",
                }))
            ),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }

        const result = await response.json();

        if (result.sessionUrl) {
            await AsyncStorage.setItem("checkoutInProgress", "true");

            router.push(`/PaymentWebview?url=${encodeURIComponent(result.sessionUrl)}`);
        } else {
            console.warn("No session URL returned from the server.");
        }
    } catch (error) {
        console.error("Error during checkout:", error);
    }
};
