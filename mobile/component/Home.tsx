import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput, RefreshControl,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import ProductSection from "@/component/ProductSection";
import { useSearch } from "@/hooks/useSearch";

const { width: screenWidth } = Dimensions.get("window");

const HomeScreen = () => {
  const [searchText, setSearchText] = useState("");
  const { items, searchItems } = useSearch();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  useEffect(() => {
    searchItems("");
  }, []);

  const handleSearch = () => {
    searchItems(searchText);
  };
  const handleCartPress = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) return router.push("/(tabs)/auth/login");

      const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
      const response = await fetch(
        `http://${url}:8888/api/v1/tryclothapp/auth/introspect`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        }
      );

      console.log(response);

      const data = await response.json();
      if (response.ok && data.result.valid) {
        router.push("/checkout");
      } else {
        router.push("/(tabs)/auth/login");
      }
    } catch (error) {
      console.error(error);
      router.push("/(tabs)/auth/login");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity style={styles.cartIcon} onPress={handleCartPress}>
          <FontAwesome name="shopping-cart" size={24} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <FontAwesome
          name="search"
          size={20}
          color="#a1a1aa"
          style={styles.searchIcon}
          onPress={handleSearch}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>

      <ScrollView style={styles.mainContent}
                  refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                  }>

        <ProductSection title="Featured" items={items.slice(12, 24)} />
        <ProductSection title="You Might Son" items={items.slice(0, 12)} />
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
    aspectRatio: 1,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    resizeMode: "contain",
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
  searchContainer: {
    position: "relative",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  searchIcon: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  searchInput: {
    paddingRight: 40,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
    fontSize: 16,
  },
});

export default HomeScreen;
