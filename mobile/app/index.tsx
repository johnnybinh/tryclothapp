import React, { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Welcome from "@/component/Welcome";
import { CartProvider } from "@/component/CartContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
const App = () => {
  useEffect(() => {
    const resetAsyncStorage = async () => {
      await AsyncStorage.clear();
    };

    resetAsyncStorage();
  }, []);

  return (
    <CartProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Welcome />
      </GestureHandlerRootView>
    </CartProvider>
  );
};

export default App;
