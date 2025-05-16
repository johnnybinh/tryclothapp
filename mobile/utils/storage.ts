import AsyncStorage from "@react-native-async-storage/async-storage";

export const renameKey = async (oldKey, newKey) => {
    const value = await AsyncStorage.getItem(oldKey);
    if (value !== null) {
        await AsyncStorage.setItem(newKey, value);
        await AsyncStorage.removeItem(oldKey);
    }
};
