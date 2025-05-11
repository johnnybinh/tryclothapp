import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {setToken} from "@/service/localStorageService";
import Toast from "react-native-toast-message";

//Fetch data from user
const DetailsScreen = () => {
  const [itemDetails, setItemDetails] = useState(null);
    const [isHeartSelected, setIsHeartSelected] = useState(false);
    const [heartCount, setHeartCount] = useState(910);
    const [isReminderActive, setIsReminderActive] = useState(false);
    const [token, setToken] = useState();
    const [userData, setUserData] = useState<{ id: String; email: String} | null>(null);

    //hook to getAccountId
    useEffect(() => {
        const fetchData = async () => {
            try {

                //if token is not available then call refresh token
                const storedToken = await AsyncStorage.getItem('token');
                if (!storedToken) {
                    const response = await fetch(
                        "http://localhost:8888/api/v1/tryclothapp/auth/refresh",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                token: storedToken,
                            }),
                        }
                    );

                    const data = await response.json();

                    if (response.ok && data.result) {
                        await AsyncStorage.setItem('token', data.result);
                        setToken(data.result);
                    } else {
                        return;
                    }

                }

                if (storedToken) {
                    const response = await fetch('http://localhost:8888/api/v1/tryclothapp/accounts/myInfo', {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${storedToken}`,
                        },
                    });

                    if (response.ok) {
                        const data = await response.json();
                        setUserData({
                            id: data.result.id,
                            email: data.result.email,
                        });


                        await AsyncStorage.setItem('id', data.result.id);
                        await AsyncStorage.setItem('emailAccount', data.result.email);
                    } else {
                        console.error('Failed to fetch user data');
                    }
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);




    //hook to fetch the details of cloth that user selected
    useEffect(() => {
        const fetchItemDetails = async () => {
            try {
                const storedItemId = await AsyncStorage.getItem('selectedItemId');
                if (storedItemId) {
                    const response = await fetch(`http://localhost:8082/item/${JSON.parse(storedItemId)}`);
                    const data = await response.json();
                    setItemDetails(data);
                }
            } catch (error) {
                console.error('Error fetching item details:', error);
            }
        };

        fetchItemDetails();
    }, []);

    //hook to fetch data quantity data after 1 sec
    useEffect(() => {
        let intervalId: NodeJS.Timeout;

        const fetchAndCheckQuantity = async () => {
            try {
                const storedItemId = await AsyncStorage.getItem('selectedItemId');
                if (storedItemId) {
                    const response = await fetch(`http://localhost:8082/item/${JSON.parse(storedItemId)}`);
                    const data = await response.json();

                    if (data.quantity > 0 && data.quantity !== itemDetails?.quantity) {
                        setItemDetails(data);
                        sendNotification(data);
                    } else {
                        setItemDetails(data);
                    }
                }
            } catch (error) {
                console.error('Error fetching and checking quantity:', error);
            }
        };

        intervalId = setInterval(fetchAndCheckQuantity, 1000);

        return () => clearInterval(intervalId);
    }, [itemDetails]);


    //send notification to user when quantity of cloth is changed
    const sendNotification = async (data) => {
        const selectedClothReminder = await AsyncStorage.getItem('selectedCloth');
        const accountId = await AsyncStorage.getItem('id');
        const email = await AsyncStorage.getItem('emailAccount');

        // console.log("accountId", accountId);
        // console.log("email", email);
        // console.log("selectedClothReminder", selectedClothReminder);
        try {
            if (accountId && selectedClothReminder) {
                const emailData = {
                    to: {
                        email: email,

                    },
                };
                const response = await fetch(`http://localhost:8888/api/v1/notification/email/send/${accountId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(emailData),
                });

                if (!response.ok) {
                    throw new Error(`Failed to send email: ${response.statusText}`);
                }
            }
        } catch (error) {
            console.error('Error sending notification:', error);
        }
    };


    const toggleHeart = () => {
        setIsHeartSelected(prev => !prev);
        setHeartCount(prev => (isHeartSelected ? prev - 1 : prev + 1));
    };

    // Loading state
    if (!itemDetails) {
        return (
            <View style={styles.loadingContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }

    const handleTryNow = async () => {
        try {
            if (itemDetails?.imageUrl) {
                await AsyncStorage.setItem('selectedCloth', itemDetails.itemName);
                router.push('/(tabs)/home/camera');
            }
        } catch (error) {
            console.error('Error saving image:', error);
        }
    };

    // Đổi tên key trong AsyncStorage
    const renameAsyncStorageKey = async (oldKey, newKey) => {
        try {
            const value = await AsyncStorage.getItem(oldKey);
            if (value !== null) {
                await AsyncStorage.setItem(newKey, value); // lưu với tên mới
                await AsyncStorage.removeItem(oldKey);     // xóa key cũ
                console.log(`Renamed key from ${oldKey} to ${newKey}`);
            } else {
                console.log(`Key "${oldKey}" not found`);
            }
        } catch (error) {
            console.error('Error renaming key in AsyncStorage:', error);
        }
    };


    const handleAddToCart= () => {
        renameAsyncStorageKey('selectedItemId', 'selectedClothIdCart');

        Toast.show({
            type: 'success',
            text1: 'Added to Cart',
            text2: 'The item has been added to your cart.',
        });
    }




    //when back remove selectedCloth from asyncStorage
    const handleBackButton = async () => {
        router.back();
        await AsyncStorage.removeItem('selectedCloth');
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
        <Image source={{ uri: itemDetails.tempUrl[0] }} style={styles.image} />      <Text style={styles.title}>{itemDetails.itemName}</Text>

      {/* Icon Row */}
      <View style={styles.iconRow}>
        <View style={styles.iconContainer}>
            <TouchableOpacity onPress={toggleHeart} style={styles.iconContainer}>
                <FontAwesome
                    name="heart"
                    size={24}
                    color={isHeartSelected ? "red" : "gray"}
                />
                <Text style={styles.iconText}>{heartCount}</Text>
            </TouchableOpacity>
        </View>
      </View>

        <Text style={styles.description}>Quantity: {itemDetails.quantity}</Text>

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
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  image: {
    width: '100%',
    height: 400,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconText: {
    marginLeft: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#6b21a8',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DetailsScreen;