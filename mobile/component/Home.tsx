import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import {router, useRouter} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width: screenWidth } = Dimensions.get("window");

const HomeScreen = () => {
  const handleCartPress = async () => {
    try {
      const token = await AsyncStorage.getItem("token"); // Retrieve token from AsyncStorage

      if (!token) {
        router.push("/(tabs)/auth/login"); // Redirect to login if no token
        return;
      }

      const response = await fetch("http://localhost:8888/api/v1/tryclothapp/auth/introspect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (response.ok && data.result.valid) {
        router.push("/checkout");
      } else {
        router.push("/(tabs)/auth/login");
      }
    } catch (error) {
      router.push("/(tabs)/auth/login");
    }
  };

  const handleTryNowButton = () => {
    router.push("/details");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity style={styles.cartIcon} onPress={handleCartPress}>
          <FontAwesome name="shopping-cart" size={24} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>
        <Text style={styles.sectionTitle}>Featured</Text>
        <ScrollView horizontal style={styles.horizontalScroll}>
          <View style={styles.productCard}>
            <Image
                source={{ uri: "https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg" }}
                style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>A Shirt</Text>
              <Text style={styles.productSubtitle}>It's just a shirt</Text>
              <TouchableOpacity style={styles.tryButton} onPress={handleTryNowButton}>
                <Text style={styles.tryButtonText}>Try now!</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.productCard}>
            <Image
                source={{ uri: "https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg" }}
                style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>A Shirt</Text>
              <Text style={styles.productSubtitle}>It's just a shirt</Text>
              <TouchableOpacity style={styles.tryButton}>
                <Text style={styles.tryButtonText}>Try now!</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        <Text style={styles.sectionTitle}>You Might Like</Text>
        <ScrollView horizontal style={styles.horizontalScroll}>
          <View style={styles.productCard}>
            <Image
                source={{ uri: "https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg" }}
                style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>A Shirt</Text>
              <Text style={styles.productSubtitle}>It's just a shirt</Text>
              <TouchableOpacity style={styles.tryButton}>
                <Text style={styles.tryButtonText}>Try now!</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.productCard}>
            <Image
                source={{ uri: "https://cdn.kkfashion.vn/26926-large_default/ao-thun-nu-mau-den-in-hinh-buom-asm16-35.jpg" }}
                style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>A Shirt</Text>
              <Text style={styles.productSubtitle}>It's just a shirt</Text>
              <TouchableOpacity style={styles.tryButton}>
                <Text style={styles.tryButtonText}>Try now!</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: 45,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  cartIcon: {
    padding: 8,
  },
  mainContent: {
    flex: 1,
    padding: 16,
  },
  horizontalScroll: {
    marginVertical: 16,
  },
  productCard: {
    width: screenWidth * 0.8,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginRight: 16,
  },
  productImage: {
    width: "100%",
    height: screenWidth * 0.5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  productInfo: {
    padding: 16,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7C3AED",
  },
  productSubtitle: {
    color: "#6B7280",
  },
  tryButton: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#7C3AED",
    borderRadius: 20,
  },
  tryButtonText: {
    color: "white",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default HomeScreen;