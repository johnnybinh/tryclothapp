import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useItemDetails = (onQuantityChange?: (newData: any) => void) => {
    const [itemDetails, setItemDetails] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            const itemId = await AsyncStorage.getItem("selectedItemId");
            if (itemId) {
                const res = await fetch(`http://localhost:8888/api/v1/item/${JSON.parse(itemId)}`);
                const data = await res.json();
                setItemDetails(data);
            }
        };

        fetchDetails();
    }, []);

    useEffect(() => {
        const interval = setInterval(async () => {
            const itemId = await AsyncStorage.getItem("selectedItemId");
            if (itemId) {
                const res = await fetch(`http://localhost:8888/api/v1/item/${JSON.parse(itemId)}`);
                const data = await res.json();
                if (data.quantity > 0 && data.quantity !== itemDetails?.quantity) {
                    setItemDetails(data);
                    onQuantityChange?.(data);
                } else {
                    setItemDetails(data);
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [itemDetails]);

    return { itemDetails };
};
