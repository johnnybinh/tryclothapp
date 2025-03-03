import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {FontAwesome} from "@expo/vector-icons";
import React from "react";

export default function FooterComponent(){
    return(
        <View style={styles.footer}>
            <TouchableOpacity style={styles.footerButton}>
                <FontAwesome name="home" size={24} color="black" />
                <Text style={styles.footerButtonTextActive}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerButton}>
                <FontAwesome name="camera" size={24} color="gray" />
                <Text style={styles.footerButtonText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerButton}>
                <FontAwesome name="cog" size={24} color="gray" />
                <Text style={styles.footerButtonText}>Settings</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#ddd',
    },
    footerButton: {
        alignItems: 'center',
    },
    footerButtonText: {
        color: 'gray',
    },
    footerButtonTextActive: {
        color: 'black',
    },
});

