import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

const HeartButton = ({ isSelected, count, onPress }) => (
    <TouchableOpacity onPress={onPress} style={styles.iconContainer}>
        <FontAwesome name="heart" size={24} color={isSelected ? "red" : "gray"} />
        <Text style={styles.iconText}>{count}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    iconContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconText: {
        marginLeft: 8,
        fontSize: 16,
    },
});

export default HeartButton;
