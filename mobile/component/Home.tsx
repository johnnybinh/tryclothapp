import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import Header from "@/component/Header";
import Axios from "axios";
import { item } from "../../frontend/admin/src/components/Table/Item/Columns";
import { Link } from "expo-router";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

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
  return (
    <View style={styles.container}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>
        <Text style={styles.sectionTitle}>Featured</Text>
        <ScrollView horizontal style={styles.horizontalScroll}>
          {/* <View style={styles.productCard}>r
            <Image
              source={{ uri: "https://via.placeholder.com/200" }}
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
          {/* <View style={styles.productCard}>
            <Image
              source={{ uri: "https://via.placeholder.com/200" }}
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
                r
                <Image source={item.tempUrl} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle}>{item.itemName}</Text>
                  <Text style={styles.productSubtitle}></Text>
                  <TouchableOpacity style={styles.tryButton}>
                    <Text style={styles.tryButtonText}>Try now!</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.detailsButton}>
                    {/* <Link href={`/item/${item.itemId}`}>
                      <Text style={styles.detailsText}>Details!</Text>{" "}
                    </Link> */}
                  </TouchableOpacity>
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

      {/* Footer */}
      {/* <Footer/> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: 45,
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
    resizeMode: "cover",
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
