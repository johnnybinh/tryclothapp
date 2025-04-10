import React from 'react';
import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Header from "@/component/Header";
import Footer from "@/component/Footer";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            {/* Header */}
            <Header/>

            {/* Main Content */}
            <ScrollView style={styles.mainContent}>
                <Text style={styles.sectionTitle}>Featured</Text>
                <ScrollView horizontal style={styles.horizontalScroll}>
                    <View style={styles.productCard}>
                        <Image source={{ uri: 'https://via.placeholder.com/200' }} style={styles.productImage} />
                        <View style={styles.productInfo}>
                            <Text style={styles.productTitle}>A Shirt</Text>
                            <Text style={styles.productSubtitle}>It's just a shirt</Text>
                            <TouchableOpacity style={styles.tryButton}>
                                <Text style={styles.tryButtonText}>Try now!</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.productCard}>
                        <Image source={{ uri: 'https://via.placeholder.com/200' }} style={styles.productImage} />
                        <View style={styles.productInfo}>
                            <Text style={styles.productTitle}>A Shirt</Text>
                            <Text style={styles.productSubtitle}>It's just a shirt</Text>
                            <TouchableOpacity style={styles.tryButton}>
                                <Text style={styles.tryButtonText}>Try now!</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>

                <Text style={styles.sectionTitle}>You Might Like</Text>
                <View style={styles.productCard}>
                    <Image source={{ uri: 'https://via.placeholder.com/200' }} style={styles.productImage} />
                    <View style={styles.productInfo}>
                        <Text style={styles.productTitle}>Pants</Text>
                        <TouchableOpacity style={styles.tryButton}>
                            <Text style={styles.tryButtonText}>Try</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* Footer */}
            <Footer/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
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
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        marginRight: 16,
    },
    productImage: {
        width: '100%',
        height: screenWidth * 0.5,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    productInfo: {
        padding: 16,
    },
    productTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#7C3AED',
    },
    productSubtitle: {
        color: '#6B7280',
    },
    tryButton: {
        marginTop: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#7C3AED',
        borderRadius: 20,
    },
    tryButtonText: {
        color: 'white',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default HomeScreen;