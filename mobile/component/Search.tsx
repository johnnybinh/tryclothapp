import React from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const SearchComponent = () => {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Search</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <TextInput placeholder="Search..." style={styles.searchInput} />
                <FontAwesome name="search" size={20} color="gray" />
            </View>

            {/* List Items */}
            <ScrollView contentContainerStyle={styles.listContainer}>
                {Array(4).fill(null).map((_, index) => (
                    <View key={index} style={styles.listItem}>
                        <Image
                            source={{ uri: 'https://via.placeholder.com/50' }}
                            style={styles.itemImage}
                        />
                        <View style={styles.itemTextContainer}>
                            <Text style={styles.itemTitle}>A Shirt</Text>
                            <Text style={styles.itemDescription}>Lorem ipsum dolor sit amet, consectetur</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.footerItem}>
                    <FontAwesome name="home" size={24} color="black" />
                    <Text style={styles.footerText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <FontAwesome name="camera" size={24} color="black" />
                    <Text style={styles.footerText}>Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <FontAwesome name="cog" size={24} color="black" />
                    <Text style={styles.footerText}>Settings</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 16,
        padding: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 9999,
    },
    searchInput: {
        flex: 1,
        marginRight: 8,
    },
    listContainer: {
        padding: 16,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
    },
    itemImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    itemTextContainer: {
        flex: 1,
        marginLeft: 16,
    },
    itemTitle: {
        fontWeight: 'bold',
    },
    itemDescription: {
        color: '#6b7280',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        backgroundColor: 'white',
    },
    footerItem: {
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
    },
});

export default SearchComponent;