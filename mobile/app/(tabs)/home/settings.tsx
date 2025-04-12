import { View, Text, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { Button, ButtonText } from "@/components/ui/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const settings = () => {
  const router = useRouter();
  const [token, setToken] = useState();

  useEffect(() => {
    async function getTokenFromStorage() {
      const token = await AsyncStorage.getItem("token");
      setToken(token);
    }
    getTokenFromStorage();
  }, []);

  async function handleLogout() {
    try {
      await AsyncStorage.removeItem("token");
      router.replace("/(tabs)/auth/login");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <View
      className="flex h-full  justify-center items-center"
      style={stylesheet.container}
    >
      <Button onPress={handleLogout} size="lg" className="w-72">
        <ButtonText>Logout</ButtonText>
      </Button>
      <Text>{token}</Text>
    </View>
  );
};

const stylesheet = StyleSheet.create({
  container: {
    padding: 20,
  },
});

export default settings;
