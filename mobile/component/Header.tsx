import {Text, TouchableOpacity, View, StyleSheet} from "react-native";
import React from "react";

export default function HeaderComponent(){
    return(
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Home</Text>
            <View style={styles.headerButtons}>
                <TouchableOpacity style={styles.headerButtonActive}>
                    <Text style={styles.headerButtonTextActive}>For You</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerButtonInactive}>
                    <Text style={styles.headerButtonTextInactive}>New Arrival</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerButtonInactive}>
                    <Text style={styles.headerButtonTextInactive}>Popular</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerButtonInactive: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#E9D5FF',
        borderRadius: 20,
        marginHorizontal: 4,
    },
    headerButtonTextInactive: {
        color: '#7C3AED',
    },
    headerButtonActive: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#7C3AED',
        borderRadius: 20,
        marginHorizontal: 4,
    },
    headerButtonTextActive: {
        color: 'white',
    }
});