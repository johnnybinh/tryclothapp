import React, { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Welcome from "@/component/Welcome";
import {CartProvider} from "@/component/CartContext";

const App = () => {
    useEffect(() => {
        const resetAsyncStorage = async () => {
            await AsyncStorage.clear();
        };

        resetAsyncStorage();
    }, []);

    return (
        <CartProvider>
            <Welcome />
        </CartProvider>
    );
};

export default App;