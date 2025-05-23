import { View, Text, Image } from "react-native";
import React from "react";

import { Link, useLocalSearchParams } from "expo-router";

const Output = () => {
  const { url } = useLocalSearchParams<{ url: string }>();
  const decodeUrl = decodeURIComponent(url);
  return (
    <View style={{ marginTop: 100 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          textAlign: "center",
          marginVertical: 16,
        }}
      >
        You're sơn!
      </Text>
      <Image
        source={{ uri: decodeUrl }}
        resizeMode="contain"
        style={{
          width: "100%",
          height: "80%",
          borderRadius: 8,
          marginVertical: 16,
        }}
      />
      <Link href="/(tabs)/home/home_screen">
        <Text
          style={{
            textAlign: "center",
            color: "white",
            backgroundColor: "#6200ee",
            width: "75%",
            paddingVertical: 12,
            borderRadius: 8,
            marginHorizontal: "auto",
          }}
        >
          Back to Home
        </Text>
      </Link>
    </View>
  );
};

export default Output;
