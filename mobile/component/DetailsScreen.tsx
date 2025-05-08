import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DetailsScreen = () => {
  const [itemDetails, setItemDetails] = useState(null);
    const [isHeartSelected, setIsHeartSelected] = useState(false);
    const [heartCount, setHeartCount] = useState(910);
    const [isReminderActive, setIsReminderActive] = useState(false);
    const [accountId, setAccountId] = useState(null);// Retrieve selectedCloth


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

    useEffect(() => {
        const sendNotification = async () => {
            try {
                const selectedClothReminder = await AsyncStorage.getItem('selectedClothReminder'); //SelectedCloth remove when we back
                const selectedCloth = itemDetails?.imageUrl;

                if (accountId && selectedClothReminder) {
                    const htmlContentdata = `
                    <h1>Reminder</h1>
                    <p>You have selected the following cloth:</p>
                    <img src="${selectedCloth}" alt="Selected Cloth" style="width: 100%; max-width: 300px;" />
                  `;

                    const response = await fetch(`http://localhost:8083/notification/email/send/${accountId}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            accountId,
                            htmlContent: htmlContentdata,
                        }),
                    });

                    if (!response.ok) {
                        throw new Error(`Failed to send email: ${response.statusText}`);
                    }
                }
            } catch (error) {
                console.error('Error sending notification:', error);
            }
        };

        if (itemDetails?.quantity > 0 && accountId) {
            sendNotification();
        }
    }, [itemDetails?.quantity, accountId]);

    const handleTryNow = async () => {
        try {
            if (itemDetails?.imageUrl) {
                await AsyncStorage.setItem('selectedCloth', itemDetails.imageUrl);
                router.push('/(tabs)/home/camera');
            }
        } catch (error) {
            console.error('Error saving image:', error);
        }
    };

    const handleReminder = async () => {
        try {
            const storedUserId = await AsyncStorage.getItem('storedUserId');
            if (storedUserId) {
                setAccountId(storedUserId);
                setIsReminderActive(true);

                const storedItemId = await AsyncStorage.getItem('selectedItemId');
                if (storedItemId) {
                    const response = await fetch(`http://localhost:8082/item/${JSON.parse(storedItemId)}`);
                    const data = await response.json();
                    setItemDetails(data);

                    await AsyncStorage.setItem('selectedClothReminder', data.result?.itemName || '');
                }
            }
        } catch (error) {
            console.error('Error setting reminder:', error);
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
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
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
          <View style={styles.iconContainer}>
              <FontAwesome
                  name="bell"
                  size={24}
                  color={isReminderActive ? "yellow" : "gray"} // Change to yellow when active
              />
              <TouchableOpacity onPress={handleReminder}>
                  <Text style={styles.iconText}>Reminder</Text>
              </TouchableOpacity>
          </View>
      </View>

        <Text style={styles.description}>Quantity: {itemDetails.quantity}</Text>

        {/* Try Now Button */}
      <TouchableOpacity style={styles.button} onPress={handleTryNow}>
        <Text style={styles.buttonText}>Try Now</Text>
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