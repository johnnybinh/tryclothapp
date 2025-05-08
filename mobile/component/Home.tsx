import React, { useEffect, useState } from "react";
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
import Header from "@/component/Header";
import Axios from "axios";
import { item } from "../../frontend/admin/src/components/Table/Item/Columns";
import { Link, router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width: screenWidth } = Dimensions.get("window");

const axiosInstance = Axios.create({ baseURL: "http://localhost:8082" });

const fetchItem = async () => {
  const res = await axiosInstance.get("/item/");
  console.log(res.data);
  return res.data;
};

const HomeScreen = () => {
  useEffect(() => {
    const loadItem = async () => {
      const res = await fetchItem();
      setItem(res);
    };
    loadItem();
  }, []);

  const [items, setItem] = useState([]);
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
            {/* <View style={styles.productCard}>r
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
          </View> */}
            {/* <View style={styles.productCard}>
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
          </View> */}
            {items.splice(12, 12).map((item) => (
                <>
                  <View style={styles.productCard}>
                    <Image source={item.tempUrl} style={styles.productImage} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productTitle}>{item.itemName}</Text>
                      <Text style={styles.productSubtitle}></Text>
                      <TouchableOpacity style={styles.tryButton}>
                        <Text style={styles.tryButtonText}>Try now!</Text>
                      </TouchableOpacity>
                      {/* <Link href={`/item/${item.itemId}`}>
                      <Text style={styles.detailsText}>Details!</Text>{" "}
                    </Link> */}
                    </View>
                  </View>
                </>
            ))}

          </ScrollView>

          <Text style={styles.sectionTitle}>You Might Like</Text>
          <ScrollView horizontal style={styles.horizontalScroll}>
            {items.splice(0, 11).map((item) => (
                <>
                  <View style={styles.productCard}>
                    <Image source={item.tempUrl} style={styles.productImage} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productTitle}>{item.itemName}</Text>
                      <Text style={styles.productSubtitle}></Text>
                      <TouchableOpacity style={styles.tryButton}>
                        <Text style={styles.tryButtonText}>Try now!</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </>
            ))}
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
    height: undefined,
    aspectRatio: 1,
    resizeMode: "cover",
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
  detailsButton: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#ECE8FF",
    borderRadius: 20,
  },
  detailsText: {
    color: "#7C3AED",
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default HomeScreen;