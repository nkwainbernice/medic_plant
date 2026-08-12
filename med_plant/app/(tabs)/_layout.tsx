
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Tabs, usePathname, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TabButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
  label: string;
  active: boolean;
  onPress: () => void;
};

function TabButton({
  icon,
  activeIcon,
  label,
  active,
  onPress,
}: TabButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tabButton,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={active ? activeIcon : icon}
        size={22}
        color={active ? "#2E7D32" : "#899289"}
      />

      <Text
        style={[
          styles.tabLabel,
          active && styles.activeLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function CustomTabBar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const isHome = pathname === "/(tabs)" || pathname === "/";
  const isScan = pathname.includes("/scan");
  const isHistory = pathname.includes("/history");
  const isProfile = pathname.includes("/profile");

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      <View style={styles.tabBar}>
        <TabButton
          icon="home-outline"
          activeIcon="home"
          label="Home"
          active={isHome}
          onPress={() => router.replace("/(tabs)")}
        />

        <TabButton
          icon="leaf-outline"
          activeIcon="leaf"
          label="Library"
          active={isHistory}
          onPress={() => router.replace("/(tabs)/history")}
        />

        <Pressable
          onPress={() => router.push("/(tabs)/scan")}
          style={({ pressed }) => [
            styles.scanTab,
            pressed && styles.scanPressed,
          ]}
        >
          <View style={styles.scanIcon}>
            <Ionicons
              name="scan"
              size={25}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.scanLabel}>Scan</Text>
        </Pressable>

        <TabButton
          icon="person-outline"
          activeIcon="person"
          label="Profile"
          active={isProfile}
          onPress={() => router.replace("/(tabs)/profile")}
        />
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={() => <CustomTabBar />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="scan" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "transparent",
  },

  tabBar: {
    minHeight: 72,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E7ECE5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
    position: "relative",
  },

  tabButton: {
    width: 75,
    height: 62,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  tabLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#899289",
  },

  activeLabel: {
    color: "#2E7D32",
    fontWeight: "800",
  },

  scanTab: {
    width: 76,
    height: 82,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -25,
  },

  scanIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 5,
    borderColor: "#F7F9F5",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },

  scanLabel: {
    color: "#2E7D32",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 2,
  },

  pressed: {
    opacity: 0.7,
  },

  scanPressed: {
    transform: [{ scale: 0.94 }],
  },
});

