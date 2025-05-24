import {View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity} from "react-native";
import React, { useEffect, useState } from "react";
import { Button, ButtonText } from "@/components/ui/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router, useFocusEffect, useRouter} from "expo-router";
import {Ionicons} from "@expo/vector-icons";

const settings = () => {
  const router = useRouter();
  const [token, setToken] = useState();

  useFocusEffect(
      React.useCallback(() => {
        AsyncStorage.getItem("token").then(setToken);
      }, [])
  );

  useEffect(() => {
    async function getTokenFromStorage() {
      const token = await AsyncStorage.getItem("token");
      setToken(token);
    }
    getTokenFromStorage();
  }, []);
  async function handleLogout() {
    await AsyncStorage.removeItem("token");
    setToken(null);
    router.replace("/(tabs)/auth/login");
  }

  function handleLogin() {
    router.push("/(tabs)/auth/login");
  }

  const handleProfile = async () => {
    const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
    try {
      const token = await AsyncStorage.getItem("token"); // Retrieve token from AsyncStorage

      if (!token) {
        router.push("/(tabs)/auth/login"); // Redirect to login if no token
        return;
      }

      const response = await fetch(`http://${url}:8888/api/v1/tryclothapp/auth/introspect`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (response.ok && data.result.valid) {
        router.push("/(tabs)/profile");
      } else {
        router.push("/(tabs)/auth/login");
      }
    } catch (error) {
      router.push("/(tabs)/auth/login");
    }
  };

  return (
      <SafeAreaView style={styles.container}>
        <View style={styles.profileContainer}>
          <Text style={styles.sectionTitle}>About me</Text>
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} onPress={handleProfile}>
              <Ionicons name="person-outline" size={24} color="black" />
              <Text style={styles.menuText}>My Profile</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="images-outline" size={24} color="black" />
              <Text style={styles.menuText}>My Photos</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="heart-outline" size={24} color="black" />
              <Text style={styles.menuText}>My Favourite</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="camera-outline" size={24} color="black" />
              <Text style={styles.menuText}>Camera</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/(tabs)/account")}>
              <Ionicons name="person-outline" size={24} color="black" />
              <Text style={styles.menuText}>Account</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="card-outline" size={24} color="black" />
              <Text style={styles.menuText}>Payment</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity
                style={styles.menuItem}
                onPress={token ? handleLogout : handleLogin}
            >
              <Text style={styles.menuText}>{token ? "Logout" : "Login"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginTop: 10,
  },
  menuContainer: {
    backgroundColor: '#f0f4f8',
    borderRadius: 15,
    width: '100%',
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginHorizontal: 20,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingVertical: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  navTextActive: {
    color: '#000',
    marginTop: 5,
  },
  navTextInactive: {
    color: '#999',
    marginTop: 5,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -10,
    width: 50,
    height: 3,
    backgroundColor: '#000',
    borderRadius: 3,
  },
});

export default settings;
