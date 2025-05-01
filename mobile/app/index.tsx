import React, { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Welcome from "@/component/Welcome";

const App = () => {
    useEffect(() => {
        const resetAsyncStorage = async () => {
            await AsyncStorage.clear();
        };

        resetAsyncStorage();
    }, []);

    return <Welcome />;
};

export default App;