import React from "react";
import { Text, Pressable, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "../constants/Colors";

interface GradientButtonProps {
  title: string;
  onPress: () => void;
}

export default function GradientButton({
  title,
  onPress,
}: GradientButtonProps) {
  return (
    <Pressable onPress={onPress}>
      <LinearGradient
        colors={[Colors.primaryLight, Colors.primary]}
        style={styles.button}
      >
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 55,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "700",
  },
});