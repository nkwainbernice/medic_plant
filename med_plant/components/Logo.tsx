import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Logo() {
  return (
    <View
      style={{
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons
        name="leaf"
        size={48}
        color="#2E7D32"
      />
    </View>
  );
}