import { useState } from "react";
import { router } from "expo-router";

export function useHomeBtn() {
    const [count, setCount] = useState(0);

    const handleHomeBtn = async () => {
        if (count > 3) {
            router.push("/notfound");
            return;
        } else {
            setCount(c => c + 1);
            router.push("/(tabs)/home/home_screen");
        }
    };

    return { count, handleHomeBtn };
}