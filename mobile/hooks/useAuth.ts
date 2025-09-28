import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useAuth = () => {
  const [userData, setUserData] = useState<{
    id: string;
    email: string;
    username: string;
  } | null>(null);

  const url = process.env.EXPO_PUBLIC_BACKEND_PATH;

  useEffect(() => {
    const fetchData = async () => {
      try {
        let token = await AsyncStorage.getItem("token");

        if (!token) {
          const res = await fetch(
            `http://${url}/api/v1/tryclothapp/auth/refresh`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ token }),
            }
          );
          const data = await res.json();
          if (res.ok && data.result) {
            token = data.result;
            await AsyncStorage.setItem("token", token);
          } else {
            return;
          }
        }

        const res = await fetch(
          `http://${url}:8888/api/v1/tryclothapp/accounts/myInfo`,
          {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.ok) {
          const data = await res.json();
          setUserData({
            id: data.result.id,
            email: data.result.email ? data.result.email : "son@gmail.com",
            username: data.result.username,
          });
          await AsyncStorage.setItem("id", data.result.id);
          await AsyncStorage.setItem("emailAccount", data.result.email);
          await AsyncStorage.setItem("username", data.result.username);
        }
      } catch (err) {
        console.error("Auth error:", err);
      }
    };

    fetchData();
  }, []);

  return { userData };
};
