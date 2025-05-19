import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { useItemDetails } from "@/hooks/useItemDetails";
import HeartButton from "@/component/HeartButton";
import { useAuth } from "@/hooks/useAuth";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/ui/button";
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
  const [amount, setAmount] = useState(0);

  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  //sheet
  const handleClosePress = () => bottomSheetRef.current?.close();
  const handleOpenPress = () => bottomSheetRef.current?.expand();
  const snapPoints = useMemo(() => ["25%"], []);
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        animatedIndex={props.animatedIndex}
        animatedPosition={props.animatedPosition}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
      />
    ),
    []
  );

  const { itemDetails } = useItemDetails<ItemDetails>(async (data) => {
    // const email = await AsyncStorage.getItem("emailAccount");
    // const id = await AsyncStorage.getItem("id");
    // const emailData = { to: { email } };
    // await fetch(`http://localhost:8888/api/v1/notification/email/send/${id}`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(emailData),
    // });
    /*This is one of those stupid legacy code that when remove, everything turn to shit
      Fuck you
      who the fuck do that
      it like a bomb that will fucking explode when being defused
    */
  });

  const toggleHeart = () => {
    setIsHeartSelected((prev) => !prev);
    setHeartCount((prev) => (isHeartSelected ? prev - 1 : prev + 1));
  };

  const handleTryNow = async () => {
    if (itemDetails) {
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
        if (amount != 0) {
          cart.push({
            itemId: itemDetails.itemId,
            itemName: itemDetails.itemName,
            imageUrl: itemDetails.tempUrl?.[0] || "",
            quantity: amount,
            price: itemDetails.price || 0,
          });
          Toast.show({
            type: "success",
            text1: "Added susscesfully",
            text2: "Procceed to cart to checkout or continue shopping",
          });
          bottomSheetRef?.current?.close();
        } else {
          Toast.show({
            type: "error",
            text1: "what the fuck bro",
            text2:
              "there are 2 possability for this. You must be broke or high, or both",
          });
        }
      }

      await AsyncStorage.setItem("cartItems", JSON.stringify(cart));

      // Toast.show({
      //   type: "success",
      //   text1: "Added to Cart",
      //   text2: "The item has been added to your cart.",
      // });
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
    // console.log("reserve");
    // console.log(curUser.userData);
    // console.log();
    const res = await fetch(
      `http://localhost:8888/api/v1/item/reserve/new-request/${itemDetails.itemId}`,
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
    // console.log(res.body);
  }

  return (
    <GestureHandlerRootView style={styles.container}>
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
          <></>
        )}
      </View>

      <Text style={styles.description}>Quantity: {itemDetails.quantity}</Text>
      <View></View>
      <TouchableOpacity style={styles.button} onPress={handleTryNow}>
        <Text style={styles.buttonText}>Try Now</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={handleOpenPress}
      >
        <Text style={{ color: "#7E49FF", fontWeight: "bold", fontSize: 18 }}>
          Add to Cart
        </Text>
      </TouchableOpacity>
      <BottomSheet
        ref={bottomSheetRef}
        enablePanDownToClose={true}
        index={-1}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView style={styles.contentContainer}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Add To Cart</Text>
          <View
            style={{
              flex: 1,

              flexDirection: "row",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                width: "50%",
                textAlign: "center",
                fontWeight: "600",
                fontSize: 18,
              }}
            >
              Amount
            </Text>
            <View
              style={{
                width: "50%",
                flex: 1,
                flexDirection: "row",

                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: "#6b21a8",
                  height: 32,
                  maxWidth: "20%",
                  flex: 1,
                  justifyContent: "center",
                  borderTopLeftRadius: 5,
                  borderBottomLeftRadius: 5,
                  borderTopRightRadius: 0,
                  borderBottomRightRadius: 0,
                }}
                onPress={() => setAmount(amount + 1)}
              >
                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 18,
                    fontWeight: "600",
                    color: "white",
                  }}
                >
                  +
                </Text>
              </TouchableOpacity>
              <TextInput
                placeholder="son"
                keyboardType="number-pad"
                style={{
                  height: 32,
                  borderRadius: 5,
                  borderTopWidth: 1,
                  borderColor: "#e5e7eb",
                  borderBottomWidth: 1,
                  paddingHorizontal: 10,
                  textAlign: "center",
                  maxWidth: 36,
                }}
                value={amount.toString()}
              />
              <TouchableOpacity
                style={{
                  backgroundColor: "#6b21a8",
                  height: 32,
                  maxWidth: "20%",
                  flex: 1,
                  justifyContent: "center",
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                  borderTopRightRadius: 5,
                  borderBottomRightRadius: 5,
                }}
              >
                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 18,
                    fontWeight: "600",
                    color: "white",
                  }}
                  onPress={() => {
                    setAmount(amount - 1);
                    if (amount <= 0) {
                      setAmount(0);
                    }
                  }}
                >
                  -
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            style={{
              width: "75%",
              maxHeight: 48,
              backgroundColor: "#6b21a8",
              flex: 1,
              alignItems: "center",
              flexDirection: "row",
              gap: "12",
              justifyContent: "center",
              borderRadius: 10,
              marginBottom: 20,
            }}
            onPress={handleAddToCart}
          >
            <FontAwesome
              name="shopping-cart"
              size={24}
              style={{
                justifyContent: "center",
                alignItems: "center",
              }}
              color="white"
            />
            <Text
              style={{
                textAlign: "center",
                color: "white",
                fontSize: 18,
                fontWeight: "600",
              }}
            >
              Add to cart
            </Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheet>
      <Toast />
    </GestureHandlerRootView>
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
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
    width: "75%",
  },
  buttonSecondary: {
    backgroundColor: "#ECE8FF",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
    width: "75%",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  contentContainer: {
    flex: 1,
    gap: 12,
    alignItems: "center",
  },
});

export default DetailsScreen;
