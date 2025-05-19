import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Link, router } from "expo-router";
import { useHomeBtn } from "@/hooks/useHomeBtn";

const Welcome = () => {
  const { handleHomeBtn } = useHomeBtn();

  const handleGetStarted = async () => {
    await handleHomeBtn();
  };

  function handleSignIn() {
    router.push("/(tabs)/auth/login");
  }



  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
            source={require("../assets/images/welcome.jpg")}
            style={styles.image}
        />
      </View>
      <Text style={styles.title}>Try and Decide!</Text>
      <Text style={styles.subtitle}>Put on any clothing item and see!</Text>

      <TouchableOpacity
          style={styles.getStartedButton}
            onPress={handleGetStarted}
      >
        <Text style={styles.getStartedButtonText}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
        <Text style={styles.signInButtonText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  getStartedButton: {
    backgroundColor: "#6B46C1",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 10,
    width: "75%",
    alignItems: "center",
  },
  getStartedButtonText: {
    color: "white",
    fontSize: 18,
  },
  signInButton: {
    backgroundColor: "#E9D8FD",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
    width: "75%",
    alignItems: "center",
  },
  signInButtonText: {
    textAlign: "center",
    color: "#6B46C1",
    fontSize: 18,
  },
});

export default Welcome;
