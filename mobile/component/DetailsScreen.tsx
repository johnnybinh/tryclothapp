import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { useItemDetails } from "@/hooks/useItemDetails";
import { renameKey } from "@/utils/storage";
import HeartButton from "@/component/HeartButton";
import { useAuth } from "@/hooks/useAuth";

/*You unbelievable stupid motherfucker (binh talking to himself)
I won't even claim that i know what is happening here.
There is more red in this code than woman in their periods*/
/* TODO: Fix this shit */

/*
If i ever to become a CEO,
i will force my employee to use Open-source IDE
not because im cheap, or to save cost
but to prevent this shit from happening
thank you for ur understanding
*/

interface ItemDetails {
  itemId: string;
  itemName: string;
  imageUrl?: string;
  tempUrl: string[];
  price: number;
  quantity: number;
}

const DetailsScreen = () => {
  const [isHeartSelected, setIsHeartSelected] = useState(false);
  const [heartCount, setHeartCount] = useState(910);

  const { itemDetails } = useItemDetails<ItemDetails>(async (data) => {
    const email = await AsyncStorage.getItem("emailAccount");
    const id = await AsyncStorage.getItem("id");
    const emailData = { to: { email } };
    await fetch(`http://localhost:8888/api/v1/notification/email/send/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emailData),
    });
  });

  const toggleHeart = () => {
    setIsHeartSelected((prev) => !prev);
    setHeartCount((prev) => (isHeartSelected ? prev - 1 : prev + 1));
  };

  const handleTryNow = async () => {
    if (itemDetails?.imageUrl) {
      await AsyncStorage.setItem("selectedCloth", itemDetails.itemName);
      router.push("/(tabs)/home/camera");
    }
  };

  // const handleAddToCart = () => {
  //     renameKey("selectedItemId", "selectedClothIdCart");
  //     Toast.show({
  //         type: "success",
  //         text1: "Added to Cart",
  //         text2: "The item has been added to your cart.",
  //     });
  // };

  const curUser = useAuth();

  const handleAddToCart = async () => {
    try {
      if (!itemDetails) {
        console.error("Item details are null or undefined.");
        return;
      }

      const existingCart = await AsyncStorage.getItem("cartItems");
      let cart = existingCart ? JSON.parse(existingCart) : [];

      const itemIndex = cart.findIndex(
        (item) => item.itemId === itemDetails.itemId
      );
      if (itemIndex !== -1) {
        cart[itemIndex].quantity += 1;
      } else {
        cart.push({
          itemId: itemDetails.itemId,
          itemName: itemDetails.itemName,
          imageUrl: itemDetails.tempUrl?.[0] || "",
          quantity: 1,
          price: itemDetails.price || 0,
        });
      }

      await AsyncStorage.setItem("cartItems", JSON.stringify(cart));

      Toast.show({
        type: "success",
        text1: "Added to Cart",
        text2: "The item has been added to your cart.",
      });
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  const handleBackButton = async () => {
    try {
      router.back();
      await AsyncStorage.removeItem("selectedCloth");
    } catch (error) {
      console.error("Error handling back button", error);
    }
  };

  if (!itemDetails) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  async function handleReserve() {
    console.log("reserve");
    console.log(curUser.userData);
    console.log();
    const res = await fetch(
      `http://localhost:8082/item/reserve/new-request/${itemDetails.itemId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: curUser.userData?.username,
          userEmail: curUser.userData?.email,
        }),
      }
    );
    console.log(res.body);
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackButton}>
          <FontAwesome name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Details</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Item Details */}
      <Image source={{ uri: itemDetails.tempUrl[0] }} style={styles.image} />
      <Text style={styles.title}>{itemDetails.itemName}</Text>
      <Text style={styles.title}>
        {new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(itemDetails.price)}
      </Text>
      {/* Icons */}
      <View style={styles.iconRow}>
        <HeartButton
          isSelected={isHeartSelected}
          count={heartCount}
          onPress={toggleHeart}
        />
        {itemDetails.quantity == 0 ? (
          <TouchableOpacity onPress={handleReserve} style={{ height: "auto" }}>
            <Text style={{ fontSize: 18, fontWeight: "condensed" }}>
              Reserve
            </Text>
          </TouchableOpacity>
        ) : (
          <Text>son</Text>
        )}
      </View>

      <Text style={styles.description}>Quantity: {itemDetails.quantity}</Text>
      <View></View>
      <TouchableOpacity style={styles.button} onPress={handleTryNow}>
        <Text style={styles.buttonText}>Try Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
  },
  image: {
    width: "100%",
    height: 400,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
  },
  description: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 16,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconText: {
    marginLeft: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#6b21a8",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default DetailsScreen;
