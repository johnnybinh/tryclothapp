import React, {useEffect, useState} from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import {router, useRouter} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function MyProfileScreen() {
    const router = useRouter();
    const [token, setToken] = useState();
    const [userData, setUserData] = useState<{ id: String; username: String; password: String; firstName: string; lastName: String; email: String} | null>(null);


    useEffect(() => {
        const fetchData = async () => {
            const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
            try {
                const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
                const storedToken = await AsyncStorage.getItem('token');
                setToken(storedToken);


                if (storedToken) {
                    const response = await fetch(`http://${url}:8888/api/v1/tryclothapp/accounts/myInfo`, {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${storedToken}`,
                        },
                    });

                    if (response.ok) {
                        const data = await response.json();
                        setUserData({
                            id: data.result.id,
                            username: data.result.username,
                            password: data.result.password,
                            firstName: data.result.firstName,
                            lastName: data.result.lastName,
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

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="chevron-back" size={28} color="#000"/>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My profile</Text>
                <View style={styles.placeholder}/>
            </View>

            <ScrollView style={styles.scrollView}>
                {/* About You Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About you</Text>

                    <TouchableOpacity style={styles.field}>
                        <Text style={styles.fieldLabel}>Name</Text>
                        <View style={styles.fieldValue}>
                            <Text style={styles.fieldText}>{userData?.firstName}</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.field}>
                        <Text style={styles.fieldLabel}>Username</Text>
                        <View style={styles.fieldValue}>
                            <Text style={styles.fieldText}>{userData?.username}</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.field}>
                        <Text style={styles.fieldLabel}>Email</Text>
                        <View style={styles.fieldValue}>
                            <Text style={styles.urlText}>{userData?.email}</Text>
                            <TouchableOpacity>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.field}>
                        <Text style={styles.fieldLabel}>Bio</Text>
                        <View style={styles.fieldValue}>
                            <Text style={styles.fieldText}>Likes animals and design</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.field}>
                        <Text style={styles.fieldLabel}>Nonprofit</Text>
                        <View style={styles.fieldValue}>
                            <Text style={styles.placeholderText}>Add nonprofit to your profile</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        height: 56,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    placeholder: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    mediaOptions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    mediaOption: {
        alignItems: 'center',
    },
    mediaContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 8,
        position: 'relative',
        overflow: 'hidden',
    },
    mediaImage: {
        width: '100%',
        height: '100%',
    },
    iconOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mediaText: {
        fontSize: 16,
        marginTop: 8,
    },
    section: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    sectionTitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 16,
    },
    field: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    fieldLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    fieldValue: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    fieldText: {
        fontSize: 16,
        marginRight: 8,
        color: '#333',
    },
    placeholderText: {
        fontSize: 16,
        marginRight: 8,
        color: '#999',
    },
    urlText: {
        fontSize: 16,
        marginRight: 8,
        color: '#333',
    },
});