import {View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity} from "react-native";
import React, { useEffect, useState } from "react";
import { Button, ButtonText } from "@/components/ui/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import {Ionicons} from "@expo/vector-icons";

const settings = () => {
  const router = useRouter();
  const [token, setToken] = useState();

  useEffect(() => {
    async function getTokenFromStorage() {
      const token = await AsyncStorage.getItem("token");
      setToken(token);
    }
    getTokenFromStorage();
  }, []);
  async function handleLogout() {
    try {
      await AsyncStorage.removeItem("token");
      router.replace("/(tabs)/auth/login");
    } catch (error) {
      console.log(error);
    }
  }


  const handleProfilePress = () => {
    router.push("/(tabs)/setting/profile");
  }
  return (
      <SafeAreaView style={styles.container}>
        <View style={styles.profileContainer}>
          <Image
              source={{ uri: 'https://scontent.fsgn5-5.fna.fbcdn.net/v/t1.15752-9/489182994_1393908411780369_8681865797311859972_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeHbZraHYpb9RCA1ghX4gi-bHBdGxHUcGtQcF0bEdRwa1JLVsyPlXaO4gWvPOaBqvB9FL-6N9CuP196TUyCiat5-&_nc_ohc=OTF7Tf-287cQ7kNvwHVaTct&_nc_oc=AdkePdy--j3SVZL93c7tDfdFtXkF6dVONbRNEX-bgRe9r6r4St0W1k2o7XnpX6FZ3p8&_nc_ad=z-m&_nc_cid=0&_nc_pt=1&_nc_zt=23&_nc_ht=scontent.fsgn5-5.fna&oh=03_Q7cD2AFgHkOp2dyc_atsTgoqnqIE3LTSK5XuCPtQUXb9aammyg&oe=68267B94' }}
              style={styles.profileImage}
          />
          <Text style={styles.sectionTitle}>About me</Text>
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} onPress={handleProfilePress}>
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

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="person-outline" size={24} color="black" />
              <Text style={styles.menuText}>Account</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="card-outline" size={24} color="black" />
              <Text style={styles.menuText}>Payment</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
              <Text style={styles.menuText}>Logout</Text>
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
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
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
